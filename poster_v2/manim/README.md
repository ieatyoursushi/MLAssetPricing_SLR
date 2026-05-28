# Manim Scenes for Poster v2

These Python scenes are rendered with [Manim Community](https://www.manim.community/) to MP4s
which the React poster embeds via `<video>` tags.

## Setup

```bash
# inside poster_v2/manim/
python3.13 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

On this machine, `python3` resolves to Python 3.14, which is newer than the
Manim build stack currently uses cleanly. Use Python 3.13 for the virtualenv
unless you have already confirmed another interpreter works.

Manim also needs system dependencies: `ffmpeg`, `LaTeX` (for math labels), `cairo`, `pango`.
On macOS:

```bash
brew install ffmpeg cairo pango pkg-config
brew install --cask mactex            # full TeX (~5GB) — or use mactex-no-gui
```

## Render

Each scene file has one or more `Scene` classes. Render with:

```bash
# Quick preview (480p, opens preview window)
manim -pql function_approx.py FunctionApproximation

# Final 1080p, no preview, h264
manim -qh function_approx.py FunctionApproximation
```

Output lands under `media/videos/<file>/1080p60/<SceneClass>.mp4`. Copy to public/manim:

```bash
cp media/videos/function_approx/1080p60/FunctionApproximation.mp4 \
   ../public/manim/function-approx.mp4
```

## Scenes

| File | Scene | Used in |
|---|---|---|
| `function_approx.py` | `FunctionApproximation` | S2 — linear → poly → NN fitting a sin wave |
| `bias_variance.py`   | `BiasVarianceDecomp`    | S3 — total error decomposition |
| `gradient_descent.py`| `GradientDescent`       | optional — ball rolls down a loss landscape |
| `manifold_unroll.py` | `SwissRollUnroll`       | optional — manifold learning intuition |

## Quick render-all

```bash
for f in function_approx bias_variance gradient_descent manifold_unroll; do
  cls=$(python -c "import re,sys;print(re.sub(r'(^|_)([a-z])',lambda m:m.group(2).upper(),'$f'))")
  manim -qh $f.py $cls
done
```

## Color palette (matches poster)

```python
BG     = "#0a0e14"
ACCENT = "#5cabff"  # blue / ML
ORANGE = "#ff8466"  # gap / warning
GREEN  = "#4dd384"  # theory / hybrid
GOLD   = "#e0a82e"
PURPLE = "#c089ff"
TEXT   = "#e8edf3"
MUTED  = "#8b9aab"
```
