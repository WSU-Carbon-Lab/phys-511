// The scattering behind the figure of the home page. Nothing here draws, so
// scripts/check_scattering.mjs can compare it with known results.
// Lengths are in angstroms, q in inverse angstroms and angles in radians.
globalThis.Scattering = (() => {
	const TAU = 2 * Math.PI;

	// ------------------------------------------------------------ mathematics

	const sinc = (x) => (Math.abs(x) < 1e-4 ? 1 - (x * x) / 6 : Math.sin(x) / x);

	// Bessel function J1, for x >= 0: power series, then Hankel's expansion
	const j1 = (x) => {
		if (x < 12) {
			let term = x / 2;
			let sum = term;
			for (let k = 1; k < 40 && Math.abs(term) > 1e-17; k++) {
				term *= (-x * x) / 4 / (k * (k + 1));
				sum += term;
			}
			return sum;
		}
		let term = 1;
		let p = 1;
		let q = 0;
		for (let k = 1; k <= 8; k++) {
			term *= (4 - (2 * k - 1) ** 2) / (k * 8 * x);
			const s = [1, 1, -1, -1][k % 4];
			if (k % 2 === 1) {
				q += s * term;
			} else {
				p += s * term;
			}
		}
		const phase = x - (3 * Math.PI) / 4;
		return (
			Math.sqrt(2 / (Math.PI * x)) *
			(p * Math.cos(phase) - q * Math.sin(phase))
		);
	};

	// modified Bessel function: exp(-x) I0(x), for x >= 0
	const i0e = (x) => {
		if (x < 20) {
			let term = 1;
			let sum = 1;
			for (let k = 1; k < 60 && term > 1e-12 * sum; k++) {
				term *= (x * x) / 4 / (k * k);
				sum += term;
			}
			return sum * Math.exp(-x);
		}
		const t = 1 / (8 * x);
		return (
			(1 + t * (1 + t * (4.5 + t * (37.5 + t * 459.375)))) / Math.sqrt(TAU * x)
		);
	};

	// points and weights of the Gauss-Legendre rule on [0, 1]
	const gauss = (n) =>
		Array.from({ length: n }, (_, i) => {
			let x = Math.cos((Math.PI * (i + 0.75)) / (n + 0.5));
			let slope = 1;
			for (let pass = 0; pass < 8; pass++) {
				let [before, now] = [1, x];
				for (let k = 2; k <= n; k++) {
					[before, now] = [now, ((2 * k - 1) * x * now - (k - 1) * before) / k];
				}
				slope = (n * (x * now - before)) / (x * x - 1);
				x -= now / slope;
			}
			return { at: (1 + x) / 2, weight: 1 / ((1 - x * x) * slope * slope) };
		});

	// ------------------------------------------------- small angles: particles

	// Radii spread by 6 %, which rounds off the minima as in a real sample. A
	// particle scatters as its volume squared: radius^6 for a sphere, radius^4
	// for a cylinder of a given length.
	const spread = (count, power) => {
		const sizes = Array.from({ length: count }, (_, i) => {
			const z = (6 * i) / (count - 1) - 3;
			const size = 1 + 0.06 * z;
			return { size, weight: Math.exp((-z * z) / 2) * size ** power };
		});
		const total = sizes.reduce((sum, s) => sum + s.weight, 0);
		return sizes.map((s) => ({ size: s.size, weight: s.weight / total }));
	};
	const SPHERES = spread(31, 6);
	const CYLINDERS = spread(11, 4);
	const DIRECTIONS = gauss(128);

	const sphereP = (x) =>
		x < 1e-2
			? 1 - (x * x) / 5
			: ((3 * (Math.sin(x) - x * Math.cos(x))) / x ** 3) ** 2;

	const sphere = (q, { radius }) =>
		SPHERES.reduce(
			(sum, { size, weight }) => sum + weight * sphereP(q * radius * size),
			0,
		);

	// Averaged over every direction of the axis; u is the cosine of its angle
	// with q. A disk is a cylinder which is shorter than it is wide.
	const cylinder = (q, { radius, length }) =>
		DIRECTIONS.reduce((sum, { at: u, weight }) => {
			const across = q * Math.sqrt(1 - u * u);
			let p = 0;
			for (const s of CYLINDERS) {
				const x = across * radius * s.size;
				p += s.weight * (x < 1e-4 ? 1 : (2 * j1(x)) / x) ** 2;
			}
			return sum + weight * p * sinc((q * u * length) / 2) ** 2;
		}, 0);

	// ---------------------------------------------------- wide angles: crystal

	// A flat crystal of rectangular molecules. The cell has sides a and b at an
	// angle gamma, and one molecule in its corner or a second one in its center,
	// which tilts the same way or the other way (herringbone). `tilt` goes from
	// the direction perpendicular to a, clockwise.
	const cellVectors = ({ a, b, gamma }) => ({
		a: [a, 0],
		b: [b * Math.cos(gamma), b * Math.sin(gamma)],
	});

	const molecules = (crystal) => {
		const { a, b } = cellVectors(crystal);
		const list = [{ at: [0, 0], tilt: crystal.tilt }];
		if (crystal.second) {
			list.push({
				at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
				tilt: crystal.second === "mirror" ? -crystal.tilt : crystal.tilt,
			});
		}
		return list;
	};

	// scattering amplitude squared of a cell, relative to one molecule at q = 0
	const cellF2 = (crystal, qu, qv) => {
		let re = 0;
		let im = 0;
		for (const { at, tilt } of molecules(crystal)) {
			const [s, c] = [Math.sin(tilt), Math.cos(tilt)];
			const f =
				sinc(((qu * s + qv * c) * crystal.width) / 2) *
				sinc(((qu * c - qv * s) * crystal.thickness) / 2);
			const phase = qu * at[0] + qv * at[1];
			re += f * Math.cos(phase);
			im += f * Math.sin(phase);
		}
		return re * re + im * im;
	};

	const THERMAL = 0.08; // mean square displacement, square angstroms

	// Reflections up to a length of q. `qr` is along the film and `qz` out of
	// it. The crystal stands on its side a, or on its side b when `faceOn`,
	// which swaps the two directions.
	const reflections = (crystal, qMax) => {
		const { a, b } = cellVectors(crystal);
		const area = a[0] * b[1];
		const list = [];
		const hMax = Math.ceil((qMax * crystal.a) / TAU);
		const kMax = Math.ceil((qMax * crystal.b) / TAU);
		for (let h = -hMax; h <= hMax; h++) {
			for (let k = -kMax; k <= kMax; k++) {
				const qu = (TAU * h * b[1]) / area;
				const qv = (TAU * (k * a[0] - h * b[0])) / area;
				const q = Math.hypot(qu, qv);
				if ((h === 0 && k === 0) || q > qMax) {
					continue;
				}
				const [qr, qz] = crystal.faceOn ? [qv, qu] : [qu, qv];
				list.push({
					h,
					k,
					q,
					qr,
					qz,
					f2: cellF2(crystal, qu, qv) * Math.exp(-q * q * THERMAL),
				});
			}
		}
		return list;
	};

	// Share of the crystals which send a reflection in the direction `chi`,
	// measured from the normal of the film, when it is at `chi0` in a crystal
	// that stands straight. The crystals have any direction in the film plane,
	// and their normals are spread around that of the film with the
	// concentration kappa (von Mises-Fisher): 0 is a powder. Integrates to 1
	// over the sphere.
	const poleDensity = (chi, chi0, kappa) => {
		if (kappa < 1e-6) {
			return 1 / (2 * TAU);
		}
		const across = kappa * Math.sin(chi) * Math.sin(chi0);
		return (
			(kappa / (TAU * (1 - Math.exp(-2 * kappa)))) *
			Math.exp(kappa * (Math.cos(chi - chi0) - 1)) *
			i0e(Math.abs(across))
		);
	};

	// Width of the peaks along q for crystals of a given size (Scherrer), as
	// the standard deviation of a Gaussian
	const peakWidth = (size) => (0.9 * TAU) / size / 2.3548;

	// Smallest qr that reaches the detector at a given qz, for a beam along the
	// surface with a wavevector k: the edge of the missing wedge
	const wedge = (qz, k) => k - Math.sqrt(k * k - qz * qz);

	// Intensity at a point of the detector
	const pattern = (peaks, { kappa, size }) => {
		const sigma = peakWidth(size);
		const height = 1 / (sigma * Math.sqrt(TAU));
		const list = peaks
			.filter((p) => p.f2 > 1e-7)
			.map((p) => ({
				q: p.q,
				chi: Math.acos(Math.max(-1, Math.min(1, p.qz / p.q))),
				scale: (p.f2 * height) / p.q ** 2,
			}));
		return (qr, qz) => {
			const q = Math.hypot(qr, qz);
			const chi = Math.atan2(Math.abs(qr), qz);
			let sum = 0;
			for (const p of list) {
				const z = (q - p.q) / sigma;
				if (z > -5 && z < 5) {
					sum +=
						p.scale * Math.exp((-z * z) / 2) * poleDensity(chi, p.chi, kappa);
				}
			}
			return sum;
		};
	};

	// Do two molecules of the crystal overlap? Separating axes.
	const overlaps = (crystal) => {
		const { a, b } = cellVectors(crystal);
		const [w, t] = [crystal.width / 2, crystal.thickness / 2];
		const base = molecules(crystal);
		const axes = (m) => [
			[Math.sin(m.tilt), Math.cos(m.tilt)],
			[Math.cos(m.tilt), -Math.sin(m.tilt)],
		];
		const dot = (x, y) => x[0] * y[0] + x[1] * y[1];
		const hit = (m, n, d) => {
			const [A, B] = [axes(m), axes(n)];
			return [...A, ...B].every((axis) => {
				const reach = [A, B].reduce(
					(sum, [long, short]) =>
						sum + w * Math.abs(dot(long, axis)) + t * Math.abs(dot(short, axis)),
					0,
				);
				return Math.abs(dot(d, axis)) < reach - 1e-9;
			});
		};
		for (let i = -4; i <= 4; i++) {
			for (let j = -4; j <= 4; j++) {
				for (const [index, m] of base.entries()) {
					for (const [other, n] of base.entries()) {
						if (i === 0 && j === 0 && index === other) {
							continue;
						}
						const d = [
							n.at[0] - m.at[0] + i * a[0] + j * b[0],
							n.at[1] - m.at[1] + i * a[1] + j * b[1],
						];
						if (hit(m, n, d)) {
							return true;
						}
					}
				}
			}
		}
		return false;
	};

	return {
		j1,
		i0e,
		gauss,
		sphereP,
		sphere,
		cylinder,
		cellVectors,
		molecules,
		cellF2,
		reflections,
		poleDensity,
		peakWidth,
		wedge,
		pattern,
		overlaps,
	};
})();
