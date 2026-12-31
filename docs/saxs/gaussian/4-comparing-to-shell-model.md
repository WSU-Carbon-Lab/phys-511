# Comparing to the Shell Model

!!! goal "Learning goal"
    By the end of this page you will know when the simpler shell model is good enough, and when you
    need the Gaussian one. You need `multi_shell_form_factor` from
    [Multiple Shells](../shells/2-multiple-shells.md).

You now have two ways to compute the scattering form factor of a lipid vesicle: the
three-shell model from the Shell Models section and the Gaussian profile model from this section.
This page puts them side by side and examines when they agree, when they diverge, and
what that means for interpreting experimental data.

## Setting up the comparison

For a fair comparison, each layer should sit in the same place in both models and hold the
same number of electrons. The electrons in a layer are the **area** under its part of the
profile. A Gaussian of height $A$ and width $\sigma$ has area $A\sigma\sqrt{2\pi}$, so a slab
of the same height needs a thickness of $\sigma\sqrt{2\pi} \approx 2.5\,\sigma$.

The headgroups become slabs of that thickness, centered on the Gaussian peaks. The chain
slab fills the space between them. It is wider than the chain Gaussian, so its contrast is
reduced to keep the same area:

```python
# Gaussian model parameters (POPC)
R       = 300.0
d_HH    = 37.1
sigma_H =   3.0
sigma_C =   5.5
A_H     =  3.0e-6
A_C     =  1.2e-6
rho_water = 9.47e-6

# Equivalent three-shell parameters
t_head  = np.sqrt(2 * np.pi) * sigma_H   # headgroups, ~7.5 Å
t_chain = d_HH - t_head                  # chains fill the gap, ~29.6 Å

# Headgroup slabs are centered on the Gaussian peaks
R_outer       = R + t_head / 2
R_chain_end   = R - t_head / 2
R_chain_start = R - d_HH + t_head / 2
R_inner       = R - d_HH - t_head / 2

# SLD of each slab, with the chain contrast spread over the wider slab
rho_head  = rho_water + A_H
rho_chain = rho_water - A_C * np.sqrt(2 * np.pi) * sigma_C / t_chain

P_shell = multi_shell_form_factor(
    q,
    radii=[R_inner, R_chain_start, R_chain_end, R_outer],
    slds=[rho_water, rho_head, rho_chain, rho_head],
    rho_matrix=rho_water,
)

P_gauss = vesicle_form_factor_gaussian(q, R, d_HH, sigma_H, A_H, sigma_C, A_C,
                                        rho_water)

fig, ax = plt.subplots(figsize=(8, 5))
plot_form_factor(q, P_shell, label="Three-shell model",   ax=ax, color="tomato")
plot_form_factor(q, P_gauss, label="Gaussian profile",    ax=ax, color="steelblue")
ax.set_title("Shell model vs Gaussian profile — POPC vesicle")
plt.tight_layout()
plt.show()
```

![Form factors of the three-shell and Gaussian models, which agree at small q and separate at large q](../../images/output/saxs-gaussian-4-comparing-to-shell-model-1.png)

## What you should observe

The two curves agree closely at small $q$ and begin to diverge at larger $q$:

!!! note "Key Concept: Where the Models Differ"
    At small to intermediate $q$ — below roughly $q \approx 0.2$ Å$^{-1}$ for a
    typical lipid bilayer — both models predict nearly the same curve. The
    scattering at these length scales is dominated by the overall bilayer thickness and
    vesicle radius, which both models represent the same way.

    At larger $q$, the Gaussian profile predicts **lower** oscillations than the shell
    model, by a factor of 2 to 4 here. The reason is the $\exp(-q^2\sigma^2/2)$
    **Gaussian envelope**: each interface contributes a scattering amplitude that
    decays exponentially with $q^2$. Broader interfaces (larger $\sigma$) decay faster.
    A sharp interface has $\sigma = 0$ and no decay at all — it contributes equally at
    all $q$, which is why the shell model over-predicts high-$q$ oscillations compared
    to a real membrane.

## From sharp to smooth edges

The $\exp(-q^2\sigma^2/2)$ factor also gives a quick way to soften the shell model itself.
Blurring every edge by a width $\sigma$ multiplies the amplitude by this factor, so it
multiplies $P(q)$ by its square, $\exp(-q^2\sigma^2)$. Try three widths:

```python
fig, ax = plt.subplots(figsize=(8, 5))
plot_form_factor(q, P_shell, label="Three-shell model (sharp)", ax=ax,
                 color="tomato")

for sigma, color in [(3.0, "steelblue"), (1.0, "seagreen"), (0.3, "darkorchid")]:
    P_blurred = P_shell * np.exp(-q**2 * sigma**2)
    plot_form_factor(q, P_blurred, label=rf"Blurred by $\sigma$ = {sigma} Å",
                     ax=ax, color=color, linestyle="--")

ax.set_xlim(0.1, 1)      # zoom in on large q, where the curves differ
ax.set_ylim(1e-12, 1e-2)
ax.set_title("Blurring the edges of the shell model")
plt.tight_layout()
plt.show()
```

![The sharp shell form factor with three blurred versions, which drop faster at large q when the blur is wider](../../images/output/saxs-gaussian-4-comparing-to-shell-model-2.png)

As $\sigma$ decreases from 3.0 to 0.3 Å the blurred curve rises to meet the shell model. The
shell model is the limit of perfectly sharp edges, $\sigma \to 0$.

!!! warning "Narrowing the Gaussian peaks is not the same thing"
    Making `sigma_H` and `sigma_C` smaller in `vesicle_form_factor_gaussian` does not give the
    shell model. It makes each *layer* thinner, not its edges sharper, so the slabs turn into
    three thin sheets.

!!! example "Try It Yourself"
    1. At what value of $\sigma$ do the blurred and sharp shell models become visually
       indistinguishable across the full $q$ range? Is this physically achievable in a
       real bilayer?
    2. Fix `sigma_H = 3.0` Å and vary only `sigma_C` between 1 and 15 Å. At which
       $q$ values does the chain width affect the Gaussian curve?
    3. Divide both `A_H` and `A_C` by 100, so that there is almost no contrast. What
       happens to both curves? What would happen to the measured intensity?
    4. **Conceptual:** A SAXS experiment on POPC vesicles measures data up to
       $q_{\max} = 0.2$ Å$^{-1}$. Looking at your comparison plot, would you be able
       to distinguish the Gaussian model from the shell model at this $q$ range? What
       if $q_{\max} = 0.6$ Å$^{-1}$?

??? success "Solution"
    **Part 1:** The curves become hard to tell apart by eye around $\sigma \approx
    0.5$ Å. This is far narrower than the edges in any real fluid-phase lipid bilayer (where
    $\sigma_H \sim 3$–$5$ Å), so a sharp-interface model always has measurable error
    at large $q$ for fluid-phase membranes.

    **Part 2:** `sigma_C` changes the curve everywhere above $q \approx 0.05$
    Å$^{-1}$, not only at large $q$. With `A_C` fixed, a wider trough also holds more
    contrast, so it cancels more of the headgroups. Near 15 Å the two cancel almost exactly.
    $F(0)$ is then close to zero, and dividing by it makes the normalized curve shoot up.

    **Part 3:** Neither curve changes. $P(q)$ is divided by its value at $q = 0$, so scaling
    every contrast by the same amount cancels out. The measured intensity is not normalized.
    It scales with the contrast squared, so it would be $10^4$ times weaker.

    **Part 4:** Up to $q_{\max} = 0.2$ Å$^{-1}$ the two models nearly overlap, so
    they would be hard to tell apart in real data. Between 0.25 and 0.6 Å$^{-1}$ the shell
    model is typically 2 to 4 times higher, so data to $q_{\max} = 0.6$ Å$^{-1}$ would allow the
    Gaussian widths to be determined from a fit. This is a major reason that structural SAXS
    studies of bilayers push to higher $q$ whenever beam time and signal-to-noise allow.

!!! tip "Git checkpoint"
    ```bash
    git add notebooks/saxs_gaussian.ipynb
    git commit -m "feat: compare Gaussian and shell model form factors for POPC"
    ```

---

**What's next:** [Asymmetric Bilayer](5-asymmetric-bilayer.md) — extending the
Gaussian model to allow the inner and outer leaflets to have different structural
parameters.
