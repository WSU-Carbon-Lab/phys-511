// The figure of the home page: a tab for SAXS and a tab for GIWAXS. The
// scattering itself is in scattering.js. Crimson is what a particle or a
// molecule does, blue is how they are arranged.
(() => {
	const figure = document.getElementById("home-figure");
	if (!figure) {
		return;
	}
	const S = globalThis.Scattering;
	const TAU = 2 * Math.PI;
	const RADIANS = Math.PI / 180;
	const byId = (id) => document.getElementById(id);
	const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

	// ---------------------------------------------------------------- drawing

	// "10^-2" is written with an actual exponent
	const write = (el, text) => {
		el.replaceChildren();
		for (const [i, part] of text.split(/\^([-−]?\d+)/).entries()) {
			const span = document.createElementNS(el.namespaceURI, "tspan");
			span.textContent = part;
			if (i % 2 === 1) {
				span.setAttribute("dy", "-0.45em");
				span.setAttribute("font-size", "0.8em");
			} else if (i > 0) {
				span.setAttribute("dy", "0.36em");
			}
			el.append(span);
		}
	};

	const set = (el, attributes) => {
		for (const [key, value] of Object.entries(attributes)) {
			el.setAttribute(key, value);
		}
	};

	const draw = (parent, name, attributes = {}, text = "") => {
		const el = document.createElementNS("http://www.w3.org/2000/svg", name);
		set(el, attributes);
		if (text) {
			write(el, text);
		}
		parent.append(el);
		return el;
	};

	const path = (points) =>
		`M${points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L")}`;

	// one drawing for each frame, however fast the pointer moves
	const onFrame = (render) => {
		let waiting = false;
		return () => {
			if (!waiting) {
				waiting = true;
				requestAnimationFrame(() => {
					waiting = false;
					render();
				});
			}
		};
	};

	const chosen = (name) =>
		figure.querySelector(`input[name="${name}"]:checked`).value;
	const onChoice = (name, action) => {
		for (const input of figure.querySelectorAll(`input[name="${name}"]`)) {
			// a click on the current choice counts too: it resets the lattice
			input.addEventListener("click", action);
		}
	};

	const showSlider = (slider, text) => {
		const { min, max, valueAsNumber: value } = slider;
		const progress = ((value - min) / (max - min)) * 100;
		slider.style.setProperty("--progress", `${progress}%`);
		slider.setAttribute("aria-valuetext", text);
		slider.parentElement.querySelector("output").textContent = text;
	};

	const STEPS = {
		ArrowLeft: [-1, 0],
		ArrowRight: [1, 0],
		ArrowUp: [0, 1],
		ArrowDown: [0, -1],
	};
	const onArrows = (el, action) =>
		el.addEventListener("keydown", (event) => {
			const step = STEPS[event.key];
			if (step) {
				event.preventDefault();
				action(...step.map((s) => s * (event.shiftKey ? 5 : 1)));
			}
		});

	// ------------------------------------------------------------------- tabs

	const tabs = [...figure.querySelectorAll('[role="tab"]')];
	const openTab = (tab) => {
		for (const other of tabs) {
			const open = other === tab;
			other.setAttribute("aria-selected", open);
			other.tabIndex = open ? 0 : -1;
			byId(other.getAttribute("aria-controls")).hidden = !open;
		}
	};
	for (const [index, tab] of tabs.entries()) {
		tab.addEventListener("click", () => openTab(tab));
		tab.addEventListener("keydown", (event) => {
			const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
			if (step) {
				const next = tabs[(index + step + tabs.length) % tabs.length];
				openTab(next);
				next.focus();
			}
		});
	}

	// ------------------------------------------------------------------- SAXS

	const saxs = () => {
		const panel = byId("saxs-panel");
		const svg = panel.querySelector("svg");
		const message = panel.querySelector(".message");
		const radius = byId("saxs-radius");
		const length = byId("saxs-length");
		const neighbors = byId("saxs-neighbors");

		const Q = [0.004, 0.5]; // inverse angstrom
		const MARGIN = { top: 10, right: 6, bottom: 44, left: 42 };

		// [min, max, step, value] of the sliders. `extent` is the half-width of the
		// drawing in angstroms, for one particle and then with its neighbors.
		const SHAPES = {
			sphere: {
				radius: [20, 150, 1, 50],
				neighbors: [0, 45, 1, 30],
				extent: [150, 330],
				slope: -4,
			},
			cylinder: {
				radius: [10, 60, 1, 20],
				length: [100, 600, 5, 400],
				neighbors: [5, 80, 1, 15],
				extent: [290, 330],
				slope: -1,
			},
			disk: {
				radius: [60, 250, 1, 150],
				length: [15, 60, 1, 20],
				neighbors: [5, 60, 1, 25],
				extent: [270, 400],
				slope: -2,
			},
		};
		const MESSAGES = {
			sphere: {
				form: "Drag the radius: a bigger sphere moves the curve to smaller q.",
				structure:
					"Crowded spheres keep an even distance, so a peak grows. With no neighbors, S is 1.",
				both: "This is what you measure: the shape times the arrangement.",
			},
			cylinder: {
				form: "A long cylinder falls as 1/q between its length and its radius.",
				structure:
					"Cylinders side by side in a bundle: widen the gap and the peaks move to smaller q.",
				both: "The bundle shows up on the slope that belongs to one cylinder.",
			},
			disk: {
				form: "A thin disk falls as 1/q² between its radius and its thickness.",
				structure:
					"Disks piled up give evenly spaced peaks, at multiples of 2π over the repeat.",
				both: "The stack puts its peaks on top of the curve of one disk.",
			},
		};

		let shape = "sphere";
		let factor = "form";
		let plot;
		let cursor = null; // chosen position along the x axis, from 0 to 1

		const qAt = (t) => Q[0] * (Q[1] / Q[0]) ** t;
		const compute = (q) => {
			const r = radius.valueAsNumber;
			const near = neighbors.valueAsNumber;
			return shape === "sphere"
				? S.sphere(q, { radius: r, phi: near / 100 })
				: S.cylinder(q, {
						radius: r,
						length: length.valueAsNumber,
						gap: factor === "form" ? null : near,
						stacked: shape === "disk",
					});
		};
		const pick = ({ alone, together }, what) =>
			({ form: alone, structure: together / alone, both: together })[what];

		const layout = () => {
			const width = svg.clientWidth;
			const height = svg.clientHeight;
			const right = width - MARGIN.right;
			const bottom = height - MARGIN.bottom;
			// powers of ten at the top and at the bottom
			const [high, low] = { form: [0, -6], structure: [2, -2], both: [2, -6] }[
				factor
			];
			const x = (q) =>
				MARGIN.left +
				(Math.log(q / Q[0]) / Math.log(Q[1] / Q[0])) * (right - MARGIN.left);
			const y = (i) =>
				MARGIN.top +
				((high - Math.log10(i)) / (high - low)) * (bottom - MARGIN.top);

			const focused = svg.contains(document.activeElement);
			svg.replaceChildren();
			for (let d = high; d >= low; d--) {
				if (factor !== "structure" && d % 2 !== 0) {
					continue;
				}
				const at = y(10 ** d);
				draw(svg, "line", {
					class: "grid",
					x1: MARGIN.left,
					x2: right,
					y1: at,
					y2: at,
				});
				draw(
					svg,
					"text",
					{ x: MARGIN.left - 8, y: at + 4, "text-anchor": "end" },
					d >= 0 ? `${10 ** d}` : `10^${d}`,
				);
			}
			for (const q of [0.01, 0.1]) {
				draw(svg, "line", {
					class: "axis",
					x1: x(q),
					x2: x(q),
					y1: bottom,
					y2: bottom + 5,
				});
				draw(
					svg,
					"text",
					{ x: x(q), y: bottom + 19, "text-anchor": "middle" },
					`${q}`,
				);
			}
			draw(svg, "line", {
				class: "axis",
				x1: MARGIN.left,
				x2: right,
				y1: bottom,
				y2: bottom,
			});
			draw(
				svg,
				"text",
				{ x: right, y: bottom + 37, "text-anchor": "end" },
				"Scattering vector q (Å^-1)",
			);

			// the drawing is in the corner that the curve leaves empty
			const atRight = factor === "structure";
			const half =
				Math.min(right - MARGIN.left, bottom - MARGIN.top) *
				(atRight && width < 440 ? 0.19 : 0.27);
			const fade = draw(draw(svg, "defs"), "radialGradient", {
				id: "saxs-fade",
			});
			draw(fade, "stop", { offset: "0.7", "stop-color": "white" });
			draw(fade, "stop", { offset: "1", "stop-color": "black" });
			const mask = draw(fade.parentElement, "mask", {
				id: "saxs-mask",
				maskUnits: "userSpaceOnUse",
				x: -half,
				y: -half,
				width: 2 * half,
				height: 2 * half,
			});
			draw(mask, "circle", { r: half, fill: "url(#saxs-fade)" });
			const center = [
				atRight ? right - half - 8 : MARGIN.left + half + 14,
				bottom - half - 26,
			];
			plot = {
				x,
				y,
				half,
				right,
				bottom,
				scene: draw(svg, "g", { transform: `translate(${center})` }),
				scale: draw(svg, "g", {
					transform: `translate(${atRight ? right - 8 : MARGIN.left + 14},${bottom - 12})`,
				}),
				atRight,
				form: draw(svg, "path"),
				structure: draw(svg, "path"),
				both: draw(svg, "path"),
				guide: draw(svg, "line", { class: "guide" }),
				power: draw(svg, "text", { "text-anchor": "middle" }),
				rule: draw(svg, "line", { class: "rule", y2: bottom }),
				dot: draw(svg, "circle", {
					class: "dot",
					r: 5,
					tabindex: 0,
					role: "slider",
					"aria-label": "Read the curve at q",
					"aria-valuemin": Q[0],
					"aria-valuemax": Q[1],
				}),
				title: draw(svg, "text", {
					class: "value",
					x: right,
					y: MARGIN.top + 20,
					"text-anchor": "end",
				}),
				detail: draw(svg, "text", {
					x: right,
					y: MARGIN.top + 39,
					"text-anchor": "end",
				}),
			};
			plot.dot.classList.toggle("arrangement", factor === "structure");
			onArrows(plot.dot, (dx, dy) => {
				cursor = clamp((cursor ?? plot.shown) + (dx + dy) / 100, 0, 1);
				update();
			});
			plot.dot.addEventListener("blur", () => {
				cursor = null;
				refresh();
			});
			if (focused) {
				plot.dot.focus({ preventScroll: true });
			}
		};

		// A cylinder whose axis goes up, seen a little from above, around (x, y)
		const drawCylinder = (parent, className, x, y, r, half, view) => {
			const g = draw(parent, "g", { class: className });
			const flat = r * view;
			draw(g, "path", {
				d: `M${x - r},${y - half}V${y + half}A${r},${flat} 0 0 0 ${x + r},${y + half}V${y - half}`,
			});
			draw(g, "ellipse", { cx: x, cy: y - half, rx: r, ry: flat });
			return g;
		};

		const drawScene = () => {
			const { scene, half, scale } = plot;
			const alone = factor === "form";
			const r = radius.valueAsNumber;
			const l = length.valueAsNumber;
			const near = neighbors.valueAsNumber;
			const unit = half / SHAPES[shape].extent[alone ? 0 : 1];
			const particle = "particle";
			const other = "particle neighbor";
			scene.replaceChildren();
			scene.removeAttribute("mask");
			const group = draw(scene, "g");
			let edge; // from the center to the end of the radius

			if (shape === "sphere") {
				if (!alone && near > 0) {
					scene.setAttribute("mask", "url(#saxs-mask)");
					// about the distance between neighbors at this concentration
					const apart = 2 * r * Math.max(1.02, (0.64 / (near / 100)) ** (1 / 3));
					for (let i = -9; i <= 9; i++) {
						for (let j = -9; j <= 9; j++) {
							// uneven, but the same at each frame
							const shake = 0.5 * (apart - 2 * r);
							const [dx, dy] = [
								(i + j / 2) * apart + shake * Math.sin(12.9 * i + 78.2 * j),
								j * apart * 0.866 + shake * Math.sin(39.3 * i + 11.1 * j),
							];
							if ((i || j) && Math.hypot(dx, dy) * unit < half + r * unit) {
								draw(group, "circle", {
									class: other,
									cx: dx * unit,
									cy: dy * unit,
									r: r * unit,
								});
							}
						}
					}
				}
				draw(group, "circle", { class: particle, r: r * unit });
				edge = [0, 0, r * unit, 0];
			} else if (shape === "cylinder") {
				const view = 0.38;
				group.setAttribute("transform", "rotate(52)");
				const top = (-l / 2) * unit;
				const spots = [[0, 0]];
				if (!alone) {
					for (let i = 0; i < 6; i++) {
						const angle = (i * TAU) / 6;
						const d = 2 * r + near;
						spots.push([d * Math.cos(angle), d * Math.sin(angle)]);
					}
				}
				spots.sort((m, n) => m[1] - n[1]);
				for (const [dx, dy] of spots) {
					drawCylinder(
						group,
						dx || dy ? other : particle,
						dx * unit,
						dy * view * unit,
						r * unit,
						(l / 2) * unit,
						view,
					);
				}
				edge = [0, top, r * unit, top];
			} else {
				const view = 0.3;
				const repeat = (l + near) * unit;
				const reach = alone ? 0 : (S.NEIGHBORS - 1) / 2;
				for (let i = -reach; i <= reach; i++) {
					drawCylinder(
						group,
						i ? other : particle,
						0,
						-i * repeat,
						r * unit,
						(l / 2) * unit,
						view,
					);
				}
				const top = (-l / 2) * unit;
				edge = alone ? [0, top, r * unit, top] : null;
			}
			if (edge) {
				const [x1, y1, x2, y2] = edge;
				draw(group, "line", { class: "radius", x1, y1, x2, y2 });
			}

			scale.replaceChildren();
			const bar = 100 * unit;
			const from = plot.atRight ? -bar : 0;
			draw(scale, "path", { class: "axis", d: `M${from},-3v6m0,-3h${bar}m0,-3v6` });
			draw(
				scale,
				"text",
				{
					x: plot.atRight ? from - 7 : bar + 7,
					y: 4,
					"text-anchor": plot.atRight ? "end" : "start",
				},
				"100 Å",
			);
		};

		// what the dot shows until the reader moves it
		const landmark = (samples, values) => {
			const turn = (from, sign) => {
				for (let i = Math.max(from, 1); i < values.length - 1; i++) {
					if (
						sign * (values[i] - values[i - 1]) > 0 &&
						sign * (values[i] - values[i + 1]) >= 0
					) {
						return i;
					}
				}
				return -1;
			};
			if (factor === "form") {
				if (shape === "disk") {
					const l = length.valueAsNumber;
					return {
						at: Math.log(TAU / l / Q[0]) / Math.log(Q[1] / Q[0]),
						text: "minimum at 2π / thickness",
					};
				}
				const i = turn(0, -1);
				return i < 0 ? null : { at: samples[i].t, text: "first minimum" };
			}
			let i = -1;
			if (shape === "sphere") {
				if (neighbors.valueAsNumber > 0) {
					const s = samples.map((p) => p.together / p.alone);
					i = s.indexOf(Math.max(...s));
				}
			} else {
				// the first peak after the rise at small q, where a group of 7
				// scatters as one big particle
				const s = samples.map((p) => p.together / p.alone);
				i = s.findIndex(
					(v, n) => n > 2 && v > s[n - 1] && v >= (s[n + 1] ?? v) && v > 1,
				);
			}
			return i < 0
				? null
				: {
						at: samples[i].t,
						text: `peak of S, 2π / q = ${(TAU / samples[i].q).toFixed(0)} Å`,
					};
		};

		const update = () => {
			if (!svg.clientWidth) {
				return;
			}
			const { x, y, bottom } = plot;
			const count = shape === "sphere" ? 420 : 240;
			const samples = Array.from({ length: count + 1 }, (_, i) => {
				const t = i / count;
				const q = qAt(t);
				return { t, q, ...compute(q) };
			});
			const visible = {
				form: ["form"],
				structure: ["structure"],
				both: ["form", "structure", "both"],
			}[factor];
			for (const what of ["form", "structure", "both"]) {
				const el = plot[what];
				el.setAttribute(
					"class",
					`curve ${what}${what === factor ? " main" : ""}`,
				);
				const points = [];
				for (const sample of visible.includes(what) ? samples : []) {
					const at = y(pick(sample, what));
					points.push([x(sample.q), clamp(at, 0, bottom)]);
					if (at > bottom) {
						break;
					}
				}
				el.setAttribute("d", points.length ? path(points) : "");
			}

			// the slope between the two sizes of the particle
			const r = radius.valueAsNumber;
			const l = length.valueAsNumber;
			const { slope } = SHAPES[shape];
			const [q1, q2] = {
				sphere: [4 / r, 0.4],
				cylinder: [4 / l, 1 / r],
				disk: [2.5 / r, 1.5 / l],
			}[shape];
			const drawn = factor === "form" && q2 / q1 > 1.8;
			plot.guide.style.display = plot.power.style.display = drawn ? "" : "none";
			if (drawn) {
				const middle = Math.sqrt(q1 * q2);
				const near =
					shape === "sphere" ? 9 / (middle * r) ** 4 : compute(middle).alone;
				const line = (q) => 2.2 * near * (q / middle) ** slope;
				set(plot.guide, { x1: x(q1), y1: y(line(q1)), x2: x(q2), y2: y(line(q2)) });
				set(plot.power, { x: x(middle) + 16, y: y(line(middle)) - 8 });
				write(plot.power, `q^${slope}`);
			}

			const mark = landmark(
				samples,
				samples.map((p) => pick(p, factor)),
			);
			const t = clamp(cursor ?? mark?.at ?? 0.5, 0, 1);
			plot.shown = t;
			const q = qAt(t);
			const value = pick(compute(q), factor);
			const at = clamp(y(value), 0, bottom);
			set(plot.rule, { x1: x(q), x2: x(q), y1: at });
			set(plot.dot, {
				cx: x(q),
				cy: at,
				"aria-valuenow": q.toFixed(3),
				"aria-valuetext": `q ${q.toFixed(3)} per angstrom, ${value.toPrecision(2)}`,
			});
			write(plot.title, `q = ${q.toFixed(3)} Å^-1`);
			const exponent = Math.floor(Math.log10(value));
			const number =
				exponent < -1
					? `${(value / 10 ** exponent).toFixed(1)} × 10^${exponent}`
					: value.toFixed(2);
			const name = { form: "P", structure: "S", both: "P × S" }[factor];
			write(
				plot.detail,
				cursor === null && mark ? mark.text : `${name} = ${number}`,
			);

			drawScene();
			showSlider(radius, `${r} Å`);
			showSlider(length, `${l} Å`);
			const near = neighbors.valueAsNumber;
			showSlider(neighbors, shape === "sphere" ? `${near} %` : `${near} Å`);
			message.textContent = MESSAGES[shape][factor];
		};
		const refresh = onFrame(update);

		const setUp = () => {
			const ranges = SHAPES[shape];
			for (const [slider, range] of [
				[radius, ranges.radius],
				[length, ranges.length],
				[neighbors, ranges.neighbors],
			]) {
				if (range) {
					[slider.min, slider.max, slider.step, slider.value] = range;
				}
			}
			panel.querySelector('label[for="saxs-length"]').textContent =
				shape === "disk" ? "Thickness" : "Length";
			panel.querySelector('label[for="saxs-neighbors"]').textContent =
				shape === "sphere" ? "Volume filled" : "Gap between";
		};
		const change = () => {
			byId("saxs-length-row").hidden = shape === "sphere";
			byId("saxs-neighbors-row").hidden = factor === "form";
			layout();
			update();
		};

		onChoice("shape", () => {
			if (shape !== chosen("shape")) {
				shape = chosen("shape");
				setUp();
				change();
			}
		});
		onChoice("factor", () => {
			factor = chosen("factor");
			change();
		});
		for (const slider of [radius, length, neighbors]) {
			slider.addEventListener("input", refresh);
		}
		svg.addEventListener("pointermove", (event) => {
			const at = event.clientX - svg.getBoundingClientRect().left;
			cursor = clamp((at - MARGIN.left) / (plot.right - MARGIN.left), 0, 1);
			refresh();
		});
		svg.addEventListener("pointerleave", () => {
			cursor = null;
			refresh();
		});

		// the browser may have kept the choices of the last visit
		shape = chosen("shape");
		factor = chosen("factor");
		setUp();
		new ResizeObserver(() => {
			if (svg.clientWidth) {
				change();
			}
		}).observe(svg);
	};

	// ----------------------------------------------------------------- GIWAXS

	const giwaxs = () => {
		const panel = byId("giwaxs-panel");
		const svg = panel.querySelector("svg");
		const canvas = panel.querySelector("canvas");
		const message = panel.querySelector(".message");
		const tilt = byId("giwaxs-tilt");
		const size = byId("giwaxs-size");
		const wedge = byId("giwaxs-wedge");

		const WAVEVECTOR = 5.068; // of 10 keV X-rays, inverse angstrom
		const RANGE = { left: -0.45, right: 2.15, top: 2.3 }; // inverse angstrom
		const DECADES = 3;
		const LIMITS = {
			a: [3.4, 11],
			b: [5.5, 20],
			gamma: [65 * RADIANS, 115 * RADIANS],
			tilt: [-75 * RADIANS, 75 * RADIANS],
		};
		const PACKINGS = {
			stacked: { a: 3.8, b: 16, tilt: 0, width: 12, second: null },
			slipped: { a: 4.4, b: 14.5, tilt: 32, width: 12, second: null },
			bricks: { a: 7.4, b: 14, tilt: 0, width: 12, second: "same" },
			herringbone: { a: 7.9, b: 6.1, tilt: 26, width: 6, second: "mirror" },
		};
		const preset = (name) => {
			const p = PACKINGS[name];
			return { ...p, gamma: 90 * RADIANS, tilt: p.tilt * RADIANS, thickness: 2 };
		};

		let crystal = preset("stacked");
		let selected = null; // [h, k]
		let view; // positions on the page
		let parts; // elements that move
		let peaks = [];

		// ---- where things are

		const layout = () => {
			const width = svg.clientWidth;
			const height = svg.clientHeight;
			const wide = width >= 440;
			const film = wide
				? { x: 0, y: 0, width: width * 0.45, height: height - 24 }
				: { x: 0, y: 0, width, height: height * 0.46 };
			const left = wide ? film.width + 46 : 34;
			const room = {
				width: width - left - 6,
				height: height - (wide ? 0 : film.height + 26) - 48 - 44,
			};
			const unit = Math.min(
				room.width / (RANGE.right - RANGE.left),
				room.height / RANGE.top,
			);
			const box = {
				x: left,
				width: unit * (RANGE.right - RANGE.left),
				height: unit * RANGE.top,
			};
			box.y = height - 44 - box.height;
			view = {
				film,
				box,
				unit,
				scale: Math.min(film.width / 30, (film.height - 12) / 32),
				ground: film.y + film.height - 10,
				x: (qr) => box.x + (qr - RANGE.left) * unit,
				y: (qz) => box.y + box.height - qz * unit,
			};

			svg.replaceChildren();
			const defs = draw(svg, "defs");
			const clip = draw(defs, "clipPath", { id: "giwaxs-film" });
			draw(clip, "rect", {
				x: film.x,
				y: film.y,
				width: film.width,
				height: view.ground - film.y,
			});

			// the film on its substrate
			const inFilm = draw(svg, "g", { "clip-path": "url(#giwaxs-film)" });
			parts = {
				molecules: draw(inFilm, "g"),
				planes: draw(inFilm, "path", { class: "planes" }),
				cell: draw(inFilm, "path", { class: "cell" }),
			};
			draw(svg, "rect", {
				class: "substrate",
				x: film.x,
				y: view.ground,
				width: film.width,
				height: 7,
				rx: 1,
			});
			draw(
				svg,
				"text",
				{ x: film.x, y: view.ground + 23 },
				"Film on its substrate",
			);

			// the detector
			draw(svg, "rect", { class: "frame", ...box });
			for (const q of [0, 1, 2]) {
				draw(svg, "line", {
					class: "axis",
					x1: view.x(q),
					x2: view.x(q),
					y1: box.y + box.height,
					y2: box.y + box.height + 5,
				});
				draw(
					svg,
					"text",
					{ x: view.x(q), y: box.y + box.height + 18, "text-anchor": "middle" },
					`${q}`,
				);
				draw(svg, "line", {
					class: "axis",
					x1: box.x - 5,
					x2: box.x,
					y1: view.y(q),
					y2: view.y(q),
				});
				draw(
					svg,
					"text",
					{ x: box.x - 9, y: view.y(q) + 4, "text-anchor": "end" },
					`${q}`,
				);
			}
			draw(
				svg,
				"text",
				{
					x: box.x + box.width,
					y: box.y + box.height + 36,
					"text-anchor": "end",
				},
				"In plane q (Å^-1)",
			);
			draw(
				svg,
				"text",
				{
					transform: `translate(${box.x - 24},${box.y}) rotate(-90)`,
					"text-anchor": "end",
				},
				"Out of plane q (Å^-1)",
			);
			const detector = draw(svg, "rect", { class: "detector", ...box });
			parts.dots = draw(svg, "g");
			parts.mark = draw(svg, "circle", {
				class: "mark",
				r: 7,
				tabindex: 0,
				role: "slider",
				"aria-label": "Peak",
			});
			parts.title = draw(svg, "text", {
				class: "value",
				x: box.x + box.width,
				y: box.y - 26,
				"text-anchor": "end",
			});
			parts.detail = draw(svg, "text", {
				x: box.x + box.width,
				y: box.y - 9,
				"text-anchor": "end",
			});

			for (const type of ["pointermove", "pointerdown"]) {
				detector.addEventListener(type, (event) => {
					const frame = svg.getBoundingClientRect();
					const [px, py] = [event.clientX - frame.left, event.clientY - frame.top];
					let best = 45;
					for (const p of shownPeaks()) {
						const d = Math.hypot(view.x(p.at[0]) - px, view.y(p.at[1]) - py);
						if (d < best) {
							best = d;
							selected = [p.h, p.k];
						}
					}
					refresh();
				});
			}
			onArrows(parts.mark, (dx, dy) => {
				const list = shownPeaks().sort((m, n) => m.q - n.q);
				const now = list.findIndex(isSelected);
				const next = list[clamp(now + Math.sign(dx + dy), 0, list.length - 1)];
				if (next) {
					selected = [next.h, next.k];
					update();
				}
			});

			// handles: quiet dots, with room around them for a finger
			parts.handles = {};
			for (const [name, label] of [
				["a", "Side a of the cell"],
				["b", "Side b of the cell"],
				["tilt", "Tilt of the molecule"],
			]) {
				const g = draw(svg, "g", {
					class: `handle ${name}`,
					tabindex: 0,
					role: "slider",
					"aria-label": label,
				});
				draw(g, "circle", { class: "room", r: 16 });
				draw(g, "circle", { class: "grip", r: 4.5 });
				if (name !== "tilt") {
					draw(g, "text", { x: 9, y: -8 }, name);
				}
				let offset = null;
				const point = (event) => {
					const frame = svg.getBoundingClientRect();
					return [event.clientX - frame.left, event.clientY - frame.top];
				};
				g.addEventListener("pointerdown", (event) => {
					event.preventDefault();
					g.focus({ preventScroll: true });
					g.setPointerCapture(event.pointerId);
					const [px, py] = point(event);
					const [hx, hy] = toPage(spot(name));
					offset = [px - hx, py - hy];
				});
				g.addEventListener("pointermove", (event) => {
					if (offset) {
						const [px, py] = point(event);
						move(name, fromPage([px - offset[0], py - offset[1]]));
					}
				});
				// a finger on a handle moves it, not the page: touch-action is not
				// enough inside an SVG
				g.addEventListener("touchstart", (event) => event.preventDefault(), {
					passive: false,
				});
				for (const type of ["pointerup", "pointercancel"]) {
					g.addEventListener(type, () => {
						offset = null;
					});
				}
				onArrows(g, (dx, dy) => {
					if (name === "tilt") {
						crystal.tilt = clamp(
							crystal.tilt + (dx || dy) * RADIANS,
							...LIMITS.tilt,
						);
						refresh();
						return;
					}
					const step = crystal.faceOn ? [dy, dx] : [dx, dy];
					crystal[name] = clamp(
						crystal[name] + step[name === "a" ? 0 : 1] / 10,
						...LIMITS[name],
					);
					if (name === "b") {
						crystal.gamma = clamp(
							crystal.gamma - step[0] * RADIANS,
							...LIMITS.gamma,
						);
					}
					refresh();
				});
				parts.handles[name] = g;
			}
		};

		// ---- between the crystal and the page

		// the corner of the cell, in angstroms from the lower left of the film
		const corner = () => {
			const { film, scale } = view;
			const across = film.width / scale;
			return crystal.faceOn ? [across * 0.24, 13] : [across * 0.4, 8.2];
		};
		const toPage = ([u, v]) => {
			const [x, y] = crystal.faceOn ? [v, u] : [u, v];
			const [x0, y0] = corner();
			return [
				view.film.x + (x0 + x) * view.scale,
				view.ground - (y0 + y) * view.scale,
			];
		};
		const fromPage = ([px, py]) => {
			const [x0, y0] = corner();
			const x = (px - view.film.x) / view.scale - x0;
			const y = (view.ground - py) / view.scale - y0;
			return crystal.faceOn ? [y, x] : [x, y];
		};

		// a handle, in the crystal
		const spot = (name) => {
			if (name === "tilt") {
				const reach = crystal.width / 2 + 1.1;
				return [reach * Math.sin(crystal.tilt), reach * Math.cos(crystal.tilt)];
			}
			return S.cellVectors(crystal)[name];
		};
		const move = (name, [u, v]) => {
			if (name === "a") {
				crystal.a = clamp(u, ...LIMITS.a);
			} else if (name === "b") {
				crystal.b = clamp(Math.hypot(u, v), ...LIMITS.b);
				let gamma = Math.atan2(v, u);
				if (gamma < -Math.PI / 2) {
					gamma += TAU;
				}
				// a right angle is easy to find again
				if (Math.abs(gamma - Math.PI / 2) < 0.02) {
					gamma = Math.PI / 2;
				}
				crystal.gamma = clamp(gamma, ...LIMITS.gamma);
			} else {
				crystal.tilt = clamp(Math.atan2(u, v), ...LIMITS.tilt);
			}
			stop();
			refresh();
		};

		// ---- peaks

		const isSelected = (p) =>
			selected && p.h === selected[0] && p.k === selected[1];

		// Each peak once, in the half of the detector that is drawn. A crystal
		// turned around the normal of the film sends it to the other side too.
		const shownPeaks = () => {
			const strongest = Math.max(...peaks.map((p) => p.f2 / p.q ** 2));
			const list = [];
			for (const p of peaks) {
				// (h k) and (-h -k) are the two sides of the same planes
				if (p.h < 0 || (p.h === 0 && p.k < 0)) {
					continue;
				}
				const at = [Math.abs(p.qr), Math.abs(p.qz)];
				if (
					p.f2 / p.q ** 2 > strongest * 2e-3 &&
					at[0] < RANGE.right &&
					at[1] < RANGE.top
				) {
					list.push({ ...p, at });
				}
			}
			return list;
		};

		const index = (n) => (n < 0 ? `${-n}\u0305` : `${n}`);

		// ---- the film

		const drawFilm = () => {
			const { film, scale, ground } = view;
			const { a, b } = S.cellVectors(crystal);
			const base = S.molecules(crystal);
			const shape = {
				width: crystal.thickness * scale,
				height: crystal.width * scale,
				x: (-crystal.thickness * scale) / 2,
				y: (-crystal.width * scale) / 2,
				rx: 0.45 * scale,
			};
			parts.molecules.replaceChildren();
			for (let i = -14; i <= 14; i++) {
				for (let j = -9; j <= 9; j++) {
					for (const m of base) {
						const [x, y] = toPage([
							m.at[0] + i * a[0] + j * b[0],
							m.at[1] + i * a[1] + j * b[1],
						]);
						const angle = crystal.faceOn ? Math.PI / 2 - m.tilt : m.tilt;
						const rise =
							(Math.abs(Math.cos(angle)) * shape.height +
								Math.abs(Math.sin(angle)) * shape.width) /
							2;
						const reach = shape.height;
						if (
							y + rise > ground + 1 ||
							y < film.y - reach ||
							x < film.x - reach ||
							x > film.x + film.width + reach
						) {
							continue;
						}
						draw(parts.molecules, "rect", {
							...shape,
							class: i || j ? "molecule" : "molecule own",
							transform: `translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${(angle / RADIANS).toFixed(2)})`,
						});
					}
				}
			}

			const corners = [
				[0, 0],
				a,
				[a[0] + b[0], a[1] + b[1]],
				b,
			].map(toPage);
			parts.cell.setAttribute("d", `${path(corners)}Z`);
			for (const [name, g] of Object.entries(parts.handles)) {
				g.setAttribute("transform", `translate(${toPage(spot(name))})`);
			}
			const angle = Math.round(crystal.gamma / RADIANS);
			const lean = Math.round(crystal.tilt / RADIANS) || 0;
			for (const [name, limits, now, text] of [
				["a", LIMITS.a, crystal.a, `${crystal.a.toFixed(1)} angstroms`],
				[
					"b",
					LIMITS.b,
					crystal.b,
					`${crystal.b.toFixed(1)} angstroms, at ${angle} degrees from a`,
				],
				["tilt", [-75, 75], lean, `${lean} degrees`],
			]) {
				set(parts.handles[name], {
					"aria-valuemin": limits[0],
					"aria-valuemax": limits[1],
					"aria-valuenow": Number(now.toFixed(1)),
					"aria-valuetext": text,
				});
			}
			return { angle, lean };
		};

		const drawPlanes = (peak) => {
			if (!peak) {
				parts.planes.setAttribute("d", "");
				return;
			}
			// lines where the phase of the wave is a whole number of turns
			const [qx, qz] = [peak.qr, peak.qz];
			const q = Math.hypot(qx, qz);
			const [x0, y0] = toPage([0, 0]);
			const n = [qx / q, -qz / q];
			const d = (TAU / q) * view.scale;
			const reach = view.film.width + view.film.height;
			let lines = "";
			for (let i = -60; i <= 60; i++) {
				const [x, y] = [x0 + i * d * n[0], y0 + i * d * n[1]];
				if (Math.abs(i * d) < reach) {
					lines += path([
						[x - n[1] * reach, y + n[0] * reach],
						[x + n[1] * reach, y - n[0] * reach],
					]);
				}
			}
			parts.planes.setAttribute("d", lines);
		};

		// ---- the detector

		// from the page to the color of the curves, and on to that of the text
		const colors = () => {
			const probe = document.createElement("canvas");
			probe.width = probe.height = 1;
			const context = probe.getContext("2d", { willReadFrequently: true });
			const style = getComputedStyle(figure);
			return ["--card", "--link", "--foreground"].map((name) => {
				context.fillStyle = style.getPropertyValue(name);
				context.fillRect(0, 0, 1, 1);
				return [...context.getImageData(0, 0, 1, 1).data];
			});
		};
		let ramp;
		const makeRamp = () => {
			const [page, link, text] = colors();
			ramp = Array.from({ length: 256 }, (_, i) => {
				const t = i / 255;
				const [from, to, at] =
					t < 0.72 ? [page, link, t / 0.72] : [link, text, (t - 0.72) * 2.4];
				return from.map((c, n) => c + (to[n] - c) * at);
			});
		};

		const drawPattern = () => {
			const { box } = view;
			const step = 1.5; // pixels of the page for each one computed
			const columns = Math.round(box.width / step);
			const rows = Math.round(box.height / step);
			Object.assign(canvas.style, {
				left: `${box.x}px`,
				top: `${box.y}px`,
				width: `${box.width}px`,
				height: `${box.height}px`,
			});
			if (canvas.width !== columns || canvas.height !== rows) {
				canvas.width = columns;
				canvas.height = rows;
			}
			const spread = tilt.valueAsNumber;
			const powder = spread > 60;
			const intensity = S.pattern(peaks, {
				kappa: powder ? 0 : 1 / (spread * RADIANS) ** 2,
				size: size.valueAsNumber,
			});
			const values = new Float32Array(columns * rows);
			let highest = 0;
			for (let row = 0; row < rows; row++) {
				const qz = RANGE.top * (1 - (row + 0.5) / rows);
				for (let column = 0; column < columns; column++) {
					const qr =
						RANGE.left +
						((column + 0.5) / columns) * (RANGE.right - RANGE.left);
					const value = intensity(qr, qz);
					values[row * columns + column] = value;
					highest = Math.max(highest, value);
				}
			}
			const context = canvas.getContext("2d");
			const image = context.createImageData(columns, rows);
			for (let row = 0; row < rows; row++) {
				const qz = RANGE.top * (1 - (row + 0.5) / rows);
				const edge = wedge.checked ? S.wedge(qz, WAVEVECTOR) : -1;
				for (let column = 0; column < columns; column++) {
					const at = row * columns + column;
					const qr =
						RANGE.left +
						((column + 0.5) / columns) * (RANGE.right - RANGE.left);
					if (Math.abs(qr) < edge) {
						continue; // the page shows through
					}
					const t = 1 + Math.log10(values[at] / highest) / DECADES;
					const color = ramp[Math.round(clamp(t || 0, 0, 1) * 255)];
					for (let n = 0; n < 4; n++) {
						image.data[4 * at + n] = color[n];
					}
				}
			}
			context.putImageData(image, 0, 0);
			showSlider(tilt, powder ? "Powder" : `± ${spread}°`);
			showSlider(size, `${size.valueAsNumber} Å`);
		};

		// ---- everything

		const update = () => {
			if (!svg.clientWidth) {
				return;
			}
			peaks = S.reflections(crystal, 3.3);
			const list = shownPeaks();
			let peak = list.find(isSelected);
			if (!peak) {
				// the strongest one that is not only between the layers
				const strength = (p) => (p.h ? p.f2 : 0);
				peak = list.reduce(
					(best, p) => (!best || strength(p) > strength(best) ? p : best),
					null,
				);
				selected = peak && [peak.h, peak.k];
			}
			const { angle, lean } = drawFilm();
			drawPlanes(peak);
			drawPattern();

			parts.dots.replaceChildren();
			for (const p of list) {
				draw(parts.dots, "circle", {
					class: "spot",
					cx: view.x(p.at[0]),
					cy: view.y(p.at[1]),
					r: 2.5,
				});
			}
			parts.mark.style.display = peak ? "" : "none";
			if (peak) {
				const d = TAU / peak.q;
				const lift = Math.atan2(peak.at[1], peak.at[0]) / RADIANS;
				const where =
					lift < 10 ? "in plane" : lift > 80 ? "out of plane" : `at ${lift.toFixed(0)}°`;
				const position = list
					.sort((m, n) => m.q - n.q)
					.findIndex(isSelected);
				set(parts.mark, {
					cx: view.x(peak.at[0]),
					cy: view.y(peak.at[1]),
					"aria-valuemin": 1,
					"aria-valuemax": list.length,
					"aria-valuenow": position + 1,
					"aria-valuetext": `${peak.h} ${peak.k}, spacing ${d.toFixed(2)} angstroms, ${where}`,
				});
				write(
					parts.title,
					`(${index(peak.h)}${index(peak.k)}) planes, ${d.toFixed(2)} Å apart`,
				);
				write(parts.detail, `q = ${peak.q.toFixed(2)} Å^-1, ${where}`);
			}

			const cell = `a ${crystal.a.toFixed(1)} Å, b ${crystal.b.toFixed(1)} Å, angle ${angle}°, tilt ${lean}°.`;
			message.textContent = S.overlaps(crystal)
				? `${cell} These molecules overlap: give them more room.`
				: `${cell} Drag the blue handles, or point at a peak to see its planes.`;
		};
		const refresh = onFrame(update);

		// move from one packing to the next, so that the reader sees the change
		let running = 0;
		const stop = () => {
			running++;
		};
		const moveTo = (target) => {
			stop();
			const run = running;
			const from = { ...crystal };
			const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
			const start = performance.now();
			const frame = (now) => {
				if (run !== running) {
					return;
				}
				const t = still ? 1 : clamp((now - start) / 320, 0, 1);
				const ease = t * t * (3 - 2 * t);
				crystal = { ...target, faceOn: crystal.faceOn };
				for (const key of ["a", "b", "gamma", "tilt", "width"]) {
					crystal[key] = from[key] + (target[key] - from[key]) * ease;
				}
				selected = null;
				update();
				if (t < 1) {
					requestAnimationFrame(frame);
				}
			};
			requestAnimationFrame(frame);
		};

		onChoice("packing", () => moveTo(preset(chosen("packing"))));
		onChoice("facing", () => {
			crystal.faceOn = chosen("facing") === "face";
			refresh();
		});
		for (const input of [tilt, size, wedge]) {
			input.addEventListener("input", refresh);
		}

		crystal = { ...preset(chosen("packing")), faceOn: chosen("facing") === "face" };
		makeRamp();
		new MutationObserver(() => {
			makeRamp();
			refresh();
		}).observe(document.documentElement, { attributeFilter: ["class"] });
		new ResizeObserver(() => {
			if (svg.clientWidth) {
				layout();
				update();
			}
		}).observe(svg);
	};

	saxs();
	giwaxs();
})();
