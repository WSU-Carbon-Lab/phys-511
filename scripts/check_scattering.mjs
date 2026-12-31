// Compare the scattering drawn on the home page with known results.
// Run it with `make check-figure` (needs Node).
import "../docs/javascripts/scattering.js";

const S = globalThis.Scattering;
let failed = 0;
const check = (name, value, expected, tolerance) => {
	const ok = Math.abs(value - expected) <= tolerance;
	failed += ok ? 0 : 1;
	console.log(
		`${ok ? "ok  " : "FAIL"} ${name}: ${value.toPrecision(6)}, expected ${expected.toPrecision(6)}`,
	);
};
const slope = (f, q1, q2) => Math.log(f(q2) / f(q1)) / Math.log(q2 / q1);
const minimum = (f, from, to) => {
	let best = from;
	for (let x = from; x < to; x += (to - from) / 4000) {
		best = f(x) < f(best) ? x : best;
	}
	return best;
};
const TAU = 2 * Math.PI;

console.log("Bessel functions");
check("J1(1)", S.j1(1), 0.44005058574493, 1e-12);
check("first zero of J1", S.j1(3.8317059702075125), 0, 1e-9);
check("J1 across the switch", S.j1(11.9999999) - S.j1(12.0000001), 0, 1e-6);
check("exp(-x) I0(x) across the switch", S.i0e(19.999999) / S.i0e(20.000001), 1, 1e-5);
check("exp(-1) I0(1)", S.i0e(1), 0.46575960759364, 1e-9);

console.log("Sphere");
check("P at q = 0", S.sphere(1e-6, { radius: 50 }), 1, 1e-6);
check("first minimum, qR", minimum(S.sphereP, 3, 6), 4.4934, 2e-3);
check("second minimum, qR", minimum(S.sphereP, 6.5, 9), 7.7253, 2e-3);
check("Guinier: -ln P / (qR)^2", -Math.log(S.sphereP(0.1)) / 0.01, 1 / 5, 1e-3);

console.log("Cylinder and disk");
const rod = (q) => S.cylinder(q, { radius: 5, length: 4000 });
check("P at q = 0", S.cylinder(1e-6, { radius: 20, length: 400 }), 1, 1e-6);
check("long rod, slope", slope(rod, 0.01, 0.03), -1, 0.05);
check("long rod, q P(q) L / pi", (0.02 * rod(0.02) * 4000) / Math.PI, 1, 0.03);
const disk = (q) => S.cylinder(q, { radius: 300, length: 2 });
check("thin disk, slope", slope(disk, 0.03, 0.2), -2, 0.06);
check("thin disk, P (qR)^2 / 2", (disk(0.1) * 30 ** 2) / 2, 1, 0.05);
{
	const [R, L, q] = [20, 60, 0.004];
	// the 6 % spread raises the mean of R^2, weighted by R^4
	const rg2 = (R * R / 2) * (1 + 9 * 0.06 ** 2) + (L * L) / 12;
	const p = S.cylinder(q, { radius: R, length: L });
	check("Guinier: radius of gyration squared", (-3 * Math.log(p)) / q ** 2, rg2, 0.01 * rg2);
}

console.log("Crystal");
const radians = Math.PI / 180;
const crystal = { a: 4.2, b: 16, gamma: 75 * radians, tilt: 20 * radians, width: 12, thickness: 2 };
const peaks = S.reflections(crystal, 3);
const find = (list, h, k) => list.find((p) => p.h === h && p.k === k);
check("spacing of (10)", TAU / find(peaks, 1, 0).q, 4.2 * Math.sin(75 * radians), 1e-9);
check("spacing of (01)", TAU / find(peaks, 0, 1).q, 16 * Math.sin(75 * radians), 1e-9);
{
	const { a, b } = S.cellVectors(crystal);
	const p = find(peaks, 1, -2);
	check("(1 -2) along a, in turns", (p.qr * a[0] + p.qz * a[1]) / TAU, 1, 1e-9);
	check("(1 -2) along b, in turns", (p.qr * b[0] + p.qz * b[1]) / TAU, -2, 1e-9);
}
const brick = S.reflections({ a: 7.4, b: 14, gamma: Math.PI / 2, tilt: 0, width: 12, thickness: 2, second: "same" }, 3);
check("bricks, strongest with h + k odd", Math.max(...brick.filter((p) => (p.h + p.k) % 2).map((p) => p.f2)), 0, 1e-20);
const herring = S.reflections({ a: 6, b: 8, gamma: Math.PI / 2, tilt: 0.45, width: 6, thickness: 2, second: "mirror" }, 4);
check("herringbone, strongest (h0) or (0k) with an odd index", Math.max(...herring.filter((p) => p.h * p.k === 0 && (p.h + p.k) % 2).map((p) => p.f2)), 0, 1e-20);
check("herringbone, (21) is there", find(herring, 2, 1).f2 > 1e-3 ? 1 : 0, 1, 0);
for (const kappa of [0, 0.5, 30, 800]) {
	const total = S.gauss(400).reduce(
		(sum, { at, weight }) =>
			sum + weight * Math.PI * TAU * Math.sin(Math.PI * at) * S.poleDensity(Math.PI * at, 1, kappa),
		0,
	);
	check(`crystals with kappa = ${kappa}, all of them`, total, 1, 1e-3);
}
{
	const image = S.pattern(peaks, { kappa: 0, size: 100 });
	const q = find(peaks, 1, 0).q;
	check("powder, a ring is even", image(q, 0) / image(0, q), 1, 1e-9);
}
check("missing wedge on the sphere of Ewald", Math.hypot(S.wedge(1.7, 5) - 5, 1.7), 5, 1e-9);
check("overlap when squeezed", S.overlaps({ ...crystal, a: 1.5 }) ? 1 : 0, 1, 0);
check("no overlap when apart", S.overlaps(crystal) ? 1 : 0, 0, 0);

console.log(failed ? `${failed} failed` : "All good");
process.exit(failed ? 1 : 0);
