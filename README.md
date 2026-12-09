# REGEN-ICL project page

Static GitHub Pages project page for **REGEN-ICL: Revising Generated Demonstrations for Embodied In-Context Learning**. Open `index.html` locally to preview it.

## GitHub Pages

1. Copy the contents of this directory into the root of a GitHub repository (or keep it as the repository root).
2. All media files are under the 100 MB GitHub file-size limit, so they are committed as regular binary files.
3. In **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`.

## Structure

- `index.html`, `styles.css`, `script.js` — the page itself.
- `assets/` — paper PDF, method overview figure and cover images.
- `media/` — video evidence:
  - `overview.mp4` — full end-to-end pipeline montage.
  - `sim-*.mp4` — zero-shot simulation rollouts on unseen RLBench tasks.
  - `real-*.mp4` — sim-to-real rollouts on physical hardware (front and side views).
  - `recovery-*.mp4` — successful prompt-space recovery (re-anchor and local replan).
  - `ablation-*.mp4`, `failure-*.mp4` — ablations and representative failure modes.

The compiled manuscript is included at `assets/Pride-ICL.pdf`.
