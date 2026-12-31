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

		const Q = [0.004, 0.5]; // inverse angstrom
		const DECADES = 6;
		const MARGIN = { top: 10, right: 6, bottom: 44, left: 42 };

		// [min, max, step, value] of the sliders. `extent` is the half-width of the
		// drawing in angstroms.
		const SHAPES = {
			sphere: {
				radius: [20, 150, 1, 50],
				extent: 150,
				message: "Drag it: a bigger sphere moves the curve to smaller q.",
			},
			cylinder: {
				radius: [10, 60, 1, 20],
				length: [100, 600, 5, 400],
				extent: 290,
				slope: -1,
				message: "A long cylinder falls as 1/q between its length and its radius.",
			},
			disk: {
				radius: [60, 250, 1, 150],
				length: [15, 60, 1, 20],
				extent: 270,
				slope: -2,
				message: "A thin disk falls as 1/q² between its radius and its thickness.",
			},
		};

		let shape = "sphere";
		let plot;
		let cursor = null; // chosen position along the x axis, from 0 to 1

		const qAt = (t) => Q[0] * (Q[1] / Q[0]) ** t;
		const intensity = (q) => {
			const size = { radius: radius.valueAsNumber, length: length.valueAsNumber };
			return shape === "sphere" ? S.sphere(q, size) : S.cylinder(q, size);
		};

		const layout = () => {
			const right = svg.clientWidth - MARGIN.right;
			const bottom = svg.clientHeight - MARGIN.bottom;
			const x = (q) =>
				MARGIN.left +
				(Math.log(q / Q[0]) / Math.log(Q[1] / Q[0])) * (right - MARGIN.left);
			const y = (i) =>
				MARGIN.top + (-Math.log10(i) / DECADES) * (bottom - MARGIN.top);

			svg.replaceChildren();
			for (let d = 0; d <= DECADES; d += 2) {
				const at = y(10 ** -d);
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
					d === 0 ? "1" : `10^-${d}`,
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
			const half = Math.min(right - MARGIN.left, bottom - MARGIN.top) * 0.27;
			const center = [MARGIN.left + half + 14, bottom - half - 14];
			plot = {
				x,
				y,
				half,
				right,
				bottom,
				scene: draw(svg, "g", { transform: `translate(${center})` }),
				guide: draw(svg, "line", { class: "guide" }),
				power: draw(svg, "text", { "text-anchor": "end" }),
				rule: draw(svg, "line", { class: "rule", y2: bottom }),
				curve: draw(svg, "path", { class: "curve" }),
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
			onArrows(plot.dot, (dx, dy) => {
				cursor = clamp((cursor ?? plot.shown) + (dx + dy) / 100, 0, 1);
				update();
			});
			plot.dot.addEventListener("blur", () => {
				cursor = null;
				refresh();
			});
		};

		const drawScene = () => {
			const { scene, half } = plot;
			const unit = half / SHAPES[shape].extent;
			const r = radius.valueAsNumber * unit;
			scene.replaceChildren();
			const g = draw(scene, "g", { class: "particle" });
			let top = 0;
			if (shape === "sphere") {
				draw(g, "circle", { r });
			} else {
				// its axis goes up, seen a little from above; a cylinder leans
				top = (-length.valueAsNumber * unit) / 2;
				const flat = r * (shape === "disk" ? 0.3 : 0.38);
				if (shape === "cylinder") {
					g.setAttribute("transform", "rotate(52)");
				}
				draw(g, "path", {
					d: `M${-r},${top}V${-top}A${r},${flat} 0 0 0 ${r},${-top}V${top}`,
				});
				draw(g, "ellipse", { cy: top, rx: r, ry: flat });
			}
			draw(g, "line", { x1: 0, y1: top, x2: r, y2: top });
		};

		// what the dot shows until the reader moves it
		const landmark = (samples) => {
			if (shape === "disk") {
				return {
					at: Math.log(TAU / length.valueAsNumber / Q[0]) / Math.log(Q[1] / Q[0]),
					text: "minimum at 2π / thickness",
				};
			}
			const i = samples.findIndex(
				({ value }, n) =>
					n > 0 &&
					value < samples[n - 1].value &&
					value < samples[n + 1]?.value,
			);
			return i < 0 ? null : { at: samples[i].t, text: "first minimum" };
		};

		const update = () => {
			if (!svg.clientWidth) {
				return;
			}
			const { x, y, bottom } = plot;
			const count = shape === "sphere" ? 420 : 240;
			const samples = Array.from({ length: count + 1 }, (_, i) => {
				const q = qAt(i / count);
				return { t: i / count, q, value: intensity(q) };
			});
			const points = [];
			for (const { q, value } of samples) {
				const at = y(value);
				points.push([x(q), Math.min(at, bottom)]);
				if (at > bottom) {
					break;
				}
			}
			plot.curve.setAttribute("d", path(points));

			// the slope between the two sizes of the particle
			const r = radius.valueAsNumber;
			const l = length.valueAsNumber;
			const { slope } = SHAPES[shape];
			const [q1, q2] = shape === "disk" ? [2.5 / r, 1.5 / l] : [4 / l, 1 / r];
			const drawn = slope && q2 / q1 > 1.8;
			plot.guide.style.display = plot.power.style.display = drawn ? "" : "none";
			if (drawn) {
				const middle = Math.sqrt(q1 * q2);
				const near = 0.4 * intensity(middle); // just below the curve
				const line = (q) => near * (q / middle) ** slope;
				set(plot.guide, { x1: x(q1), y1: y(line(q1)), x2: x(q2), y2: y(line(q2)) });
				set(plot.power, { x: x(middle) - 12, y: y(near) + 16 });
				write(plot.power, `q^${slope}`);
			}

			const mark = landmark(samples);
			const t = clamp(cursor ?? mark?.at ?? 0.5, 0, 1);
			plot.shown = t;
			const q = qAt(t);
			const value = intensity(q);
			const at = Math.min(y(value), bottom);
			set(plot.rule, { x1: x(q), x2: x(q), y1: at });
			set(plot.dot, {
				cx: x(q),
				cy: at,
				"aria-valuenow": q.toFixed(3),
				"aria-valuetext": `q ${q.toFixed(3)} per angstrom, intensity ${value.toPrecision(2)}`,
			});
			write(plot.title, `q = ${q.toFixed(3)} Å^-1`);
			const exponent = Math.floor(Math.log10(value));
			const number =
				exponent < -1
					? `${(value / 10 ** exponent).toFixed(1)} × 10^${exponent}`
					: value.toFixed(2);
			write(
				plot.detail,
				cursor === null && mark ? mark.text : `intensity ${number}`,
			);

			drawScene();
			showSlider(radius, `${r} Å`);
			showSlider(length, `${l} Å`);
		};
		const refresh = onFrame(update);

		const setUp = () => {
			const ranges = SHAPES[shape];
			for (const [slider, range] of [
				[radius, ranges.radius],
				[length, ranges.length],
			]) {
				if (range) {
					[slider.min, slider.max, slider.step, slider.value] = range;
				}
			}
			byId("saxs-length-row").hidden = !ranges.length;
			panel.querySelector('label[for="saxs-length"]').textContent =
				shape === "disk" ? "Thickness" : "Length";
			message.textContent = ranges.message;
		};

		onChoice("shape", () => {
			if (shape !== chosen("shape")) {
				shape = chosen("shape");
				setUp();
				update();
			}
		});
		for (const slider of [radius, length]) {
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

		// the browser may have kept the choice of the last visit
		shape = chosen("shape");
		setUp();
		new ResizeObserver(() => {
			if (svg.clientWidth) {
				layout();
				update();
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

		const WAVEVECTOR = 5.068; // of 10 keV X-rays, inverse angstrom
		const Q_MAX = 2.25; // edge of the pattern, inverse angstrom
		const DECADES = 3;
		const MARGIN = { right: 6, bottom: 44, left: 42 };
		const FILM = { width: 30, height: 32 }; // the piece that is drawn, angstroms
		const CRYSTAL_SIZE = 100; // angstroms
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

		let crystal = preset("herringbone");
		let selected = null; // [h, k] of the peak that the reader points at
		let held = null; // handle in use
		let view; // positions on the page
		let parts; // elements that move
		let peaks = [];

		// ---- where things are

		const layout = () => {
			const width = svg.clientWidth;
			const height = svg.clientHeight;
			const wide = width >= 440;
			// The pattern is a quarter of a disk. The film stands in the corner that
			// it leaves empty, on the same line: the horizon of the sample. On a
			// phone it stands below.
			const top = wide ? 14 : 48;
			const film = wide ? 168 : 230;
			const scale = film / FILM.width;
			const reach = Math.min(
				width - MARGIN.left - (wide ? film + 24 : 0) - MARGIN.right,
				height - top - MARGIN.bottom - (wide ? 0 : FILM.height * scale + 40),
			);
			const unit = reach / Q_MAX;
			const horizon = top + reach;
			const right = width - MARGIN.right;
			view = {
				top,
				reach,
				unit,
				scale,
				left: wide ? right - film : (width - film) / 2,
				ground: wide ? horizon : height - 26,
				x: (qr) => MARGIN.left + qr * unit,
				y: (qz) => horizon - qz * unit,
			};
			const { x, y, left, ground } = view;

			svg.replaceChildren();
			const clip = draw(draw(svg, "defs"), "clipPath", { id: "giwaxs-film" });
			draw(clip, "rect", {
				x: left,
				y: ground - FILM.height * scale,
				width: film,
				height: FILM.height * scale,
			});

			// distances from the beam, as the grid
			for (const q of [1, 2]) {
				const r = q * unit;
				draw(svg, "path", {
					class: "grid",
					d: `M${x(0)},${y(q)}A${r},${r} 0 0 1 ${x(q)},${horizon}`,
				});
				draw(
					svg,
					"text",
					{ x: x(0) - 8, y: y(q) + 4, "text-anchor": "end" },
					`${q}`,
				);
			}
			// the edge of the missing wedge, where the arcs stop
			const edge = [];
			for (let qz = 0; Math.hypot(S.wedge(qz, WAVEVECTOR), qz) < Q_MAX; qz += 0.05) {
				edge.push([x(S.wedge(qz, WAVEVECTOR)), y(qz)]);
			}
			draw(svg, "path", { class: "grid", d: path(edge) });
			for (const q of [0, 1, 2]) {
				draw(svg, "line", {
					class: "axis",
					x1: x(q),
					x2: x(q),
					y1: horizon,
					y2: horizon + 5,
				});
				draw(
					svg,
					"text",
					{ x: x(q), y: horizon + 19, "text-anchor": "middle" },
					`${q}`,
				);
			}
			draw(svg, "line", {
				class: "axis",
				x1: x(0),
				x2: x(Q_MAX),
				y1: horizon,
				y2: horizon,
			});
			draw(
				svg,
				"text",
				{ x: x(Q_MAX), y: horizon + 37, "text-anchor": "end" },
				"In plane q (Å^-1)",
			);
			draw(
				svg,
				"text",
				{
					transform: `translate(${x(0) - 24},${y(Q_MAX)}) rotate(-90)`,
					"text-anchor": "end",
				},
				"Out of plane q (Å^-1)",
			);

			parts = {
				molecules: draw(svg, "g"),
				planes: draw(svg, "path", {
					class: "planes",
					"clip-path": "url(#giwaxs-film)",
				}),
				cell: draw(svg, "path", { class: "cell" }),
				caption: draw(svg, "text", {
					x: left + film,
					y: ground + 19,
					"text-anchor": "end",
				}),
				rule: draw(svg, "line", { class: "rule", x1: x(0), y1: horizon }),
				dot: draw(svg, "circle", { class: "dot arrangement", r: 5 }),
				title: draw(svg, "text", {
					class: "value",
					x: right,
					y: 20,
					"text-anchor": "end",
				}),
				detail: draw(svg, "text", { x: right, y: 39, "text-anchor": "end" }),
				detector: draw(svg, "path", {
					class: "detector",
					d: `M${x(0)},${horizon}V${y(Q_MAX)}A${reach},${reach} 0 0 1 ${x(Q_MAX)},${horizon}Z`,
					tabindex: 0,
					role: "slider",
					"aria-label": "Peaks of the pattern",
				}),
			};
			draw(svg, "line", {
				class: "substrate",
				x1: left,
				x2: left + film,
				y1: ground,
				y2: ground,
			});
			const { detector } = parts;
			for (const type of ["pointermove", "pointerdown"]) {
				detector.addEventListener(type, (event) => {
					const frame = svg.getBoundingClientRect();
					const [px, py] = [event.clientX - frame.left, event.clientY - frame.top];
					let best = 40;
					selected = null;
					for (const p of shownPeaks()) {
						const d = Math.hypot(x(p.at[0]) - px, y(p.at[1]) - py);
						if (d < best) {
							best = d;
							selected = [p.h, p.k];
						}
					}
					refresh();
				});
			}
			// a finger leaves when it lifts, and the peak stays
			detector.addEventListener("pointerleave", (event) => {
				if (event.pointerType === "mouse") {
					selected = null;
					refresh();
				}
			});
			detector.addEventListener("blur", () => {
				selected = null;
				refresh();
			});
			detector.addEventListener("focus", () => {
				if (!selected && detector.matches(":focus-visible")) {
					const peak = landmark(shownPeaks());
					selected = peak && [peak.h, peak.k];
					refresh();
				}
			});
			onArrows(detector, (dx, dy) => {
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
				draw(g, "circle", { class: "room", r: wide ? 12 : 16 });
				draw(g, "circle", { class: "grip", r: 4 });
				for (const [type, value] of [
					["pointerenter", name],
					["focus", name],
					["pointerleave", null],
					["blur", null],
				]) {
					g.addEventListener(type, () => {
						held = value ?? (offset || g === document.activeElement ? name : null);
						refresh();
					});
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
			return crystal.faceOn ? [7.2, 13] : [12, 8.2];
		};
		const toPage = ([u, v]) => {
			const [x, y] = crystal.faceOn ? [v, u] : [u, v];
			const [x0, y0] = corner();
			return [
				view.left + (x0 + x) * view.scale,
				view.ground - (y0 + y) * view.scale,
			];
		};
		const fromPage = ([px, py]) => {
			const [x0, y0] = corner();
			const x = (px - view.left) / view.scale - x0;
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
				// a peak in the missing wedge is marked where its arc comes out
				const out = p.q ** 2 / (2 * WAVEVECTOR) + 0.05;
				const qr = Math.max(Math.abs(p.qr), Math.min(out, p.q));
				const at = [qr, Math.sqrt(Math.max(p.q ** 2 - qr ** 2, 0))];
				if (
					p.f2 / p.q ** 2 > strongest * 2e-3 &&
					p.q < Q_MAX
				) {
					list.push({ ...p, at });
				}
			}
			return list;
		};

		// what the dot shows until the reader points at a peak: the strongest one
		// that is not only between the layers
		const landmark = (list) =>
			list.reduce(
				(best, p) => (p.h && p.f2 > (best?.f2 ?? 0) ? p : best),
				list[0],
			);

		const index = (n) => (n < 0 ? `${-n}\u0305` : `${n}`);

		// ---- the film

		const drawFilm = () => {
			const { scale } = view;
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
			// whole molecules, so that the piece of film has clean edges
			const inside = (at, angle) => {
				const [s, c] = [Math.abs(Math.sin(angle)), Math.abs(Math.cos(angle))];
				const across = (crystal.width * s + crystal.thickness * c) / 2;
				const up = (crystal.width * c + crystal.thickness * s) / 2;
				const [x, y] = [
					(at[0] - view.left) / scale,
					(view.ground - at[1]) / scale,
				];
				return (
					x >= across &&
					x <= FILM.width - across &&
					y >= up &&
					y <= FILM.height - up
				);
			};
			const middle = toPage([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
			for (let i = -14; i <= 14; i++) {
				for (let j = -9; j <= 9; j++) {
					const own = i === 0 && j === 0;
					for (const m of base) {
						const at = toPage([
							m.at[0] + i * a[0] + j * b[0],
							m.at[1] + i * a[1] + j * b[1],
						]);
						const angle = crystal.faceOn ? Math.PI / 2 - m.tilt : m.tilt;
						if (own || inside(at, angle)) {
							// they fade away from the cell
							const far = Math.hypot(at[0] - middle[0], at[1] - middle[1]);
							draw(parts.molecules, "rect", {
								...shape,
								opacity: own ? 1 : clamp(0.62 - far / scale / 45, 0.15, 1).toFixed(2),
								class: own ? "molecule own" : "molecule",
								transform: `translate(${at.map((v) => v.toFixed(2))}) rotate(${(angle / RADIANS).toFixed(2)})`,
							});
						}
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
			write(
				parts.caption,
				{
					a: `a = ${crystal.a.toFixed(1)} Å`,
					b: `b = ${crystal.b.toFixed(1)} Å, ${angle}° from a`,
					tilt: `tilt = ${lean}°`,
				}[held] ?? "Film on its substrate",
			);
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
			const reach = (FILM.width + FILM.height) * view.scale;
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
			return ["--background", "--link", "--foreground"].map((name) => {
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
			const { reach } = view;
			const side = Math.round(reach / 1.5); // points computed on each side
			Object.assign(canvas.style, {
				left: `${MARGIN.left}px`,
				top: `${view.top}px`,
				width: `${reach}px`,
				height: `${reach}px`,
			});
			if (canvas.width !== side) {
				canvas.width = canvas.height = side;
			}
			const spread = tilt.valueAsNumber;
			const powder = spread > 60;
			const intensity = S.pattern(peaks, {
				kappa: powder ? 0 : 1 / (spread * RADIANS) ** 2,
				size: CRYSTAL_SIZE,
			});
			const pixel = Q_MAX / side;
			const values = new Float32Array(side * side);
			// how much of each point the detector sees: nothing in the missing
			// wedge, and less and less at the outer edge
			const seen = new Float32Array(side * side);
			let highest = 0;
			for (let row = 0; row < side; row++) {
				const qz = Q_MAX - (row + 0.5) * pixel;
				const edge = S.wedge(qz, WAVEVECTOR);
				for (let column = 0; column < side; column++) {
					const at = row * side + column;
					const qr = (column + 0.5) * pixel;
					seen[at] =
						clamp((qr - edge) / pixel + 0.5, 0, 1) *
						clamp((Q_MAX - Math.hypot(qr, qz)) / 0.1, 0, 1);
					if (seen[at] > 0) {
						values[at] = intensity(qr, qz);
						highest = Math.max(highest, values[at]);
					}
				}
			}
			const context = canvas.getContext("2d");
			const image = context.createImageData(side, side);
			for (let at = 0; at < values.length; at++) {
				const t = 1 + Math.log10(values[at] / highest) / DECADES;
				const color = ramp[Math.round(clamp(t || 0, 0, 1) * 255)];
				for (let n = 0; n < 4; n++) {
					image.data[4 * at + n] = color[n] * (n === 3 ? seen[at] : 1);
				}
			}
			context.putImageData(image, 0, 0);
			showSlider(tilt, powder ? "Powder" : `± ${spread}°`);
		};

		// ---- everything

		const update = () => {
			if (!svg.clientWidth) {
				return;
			}
			peaks = S.reflections(crystal, 3.3);
			const list = shownPeaks();
			const pointed = list.find(isSelected);
			const peak = pointed ?? landmark(list);
			drawFilm();
			drawPlanes(pointed);
			drawPattern();

			const d = TAU / peak.q;
			const position = list.sort((m, n) => m.q - n.q).indexOf(peak);
			const [cx, cy] = [view.x(peak.at[0]), view.y(peak.at[1])];
			set(parts.dot, { cx, cy });
			set(parts.rule, { x2: cx, y2: cy });
			set(parts.detector, {
				"aria-valuemin": 1,
				"aria-valuemax": list.length,
				"aria-valuenow": position + 1,
				"aria-valuetext": `${peak.h} ${peak.k}, q ${peak.q.toFixed(2)} per angstrom, spacing ${d.toFixed(2)} angstroms`,
			});
			write(parts.title, `q = ${peak.q.toFixed(2)} Å^-1`);
			write(
				parts.detail,
				`(${index(peak.h)}${index(peak.k)}) planes, ${d.toFixed(2)} Å apart`,
			);

			message.textContent = S.overlaps(crystal)
				? "These molecules overlap: give them more room."
				: "Drag a blue handle to change the packing, or point at a peak.";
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
		tilt.addEventListener("input", refresh);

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
