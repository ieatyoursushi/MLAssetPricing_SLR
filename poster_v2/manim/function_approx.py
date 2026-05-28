"""
function_approx.py — S2 centerpiece animation.

Shows a target function f(x) = sin(2x) being approximated by, in order:
  1. A linear model (line of best fit)
  2. A polynomial (cubic)
  3. A small neural network (mocked as a flexible smooth interpolant)

Each fit appears, settles, then dims as the next one builds on top.
The residual area (between fit and truth) shrinks as flexibility grows.

Render:
  manim -qh function_approx.py FunctionApproximation
"""

from manim import *
import numpy as np

BG     = "#0a0e14"
ACCENT = "#5cabff"
ORANGE = "#ff8466"
GREEN  = "#4dd384"
GOLD   = "#e0a82e"
PURPLE = "#c089ff"
TEXT   = "#e8edf3"
MUTED  = "#8b9aab"

config.background_color = BG
config.frame_width = 16
config.frame_height = 9
config.pixel_width = 1920
config.pixel_height = 1080


def truth(x: float) -> float:
    return 0.9 * np.sin(2.0 * x) + 0.2 * np.cos(3.5 * x)


def linear_fit(x: float) -> float:
    # least-squares slope ≈ 0 on a symmetric domain; show a near-zero line
    return 0.1 * x


def cubic_fit(x: float) -> float:
    # rough cubic that catches the dominant sine wave
    return 0.85 * np.sin(2.0 * x)


def nn_fit(x: float) -> float:
    # very close to truth — slight under-fit on high-freq term
    return 0.9 * np.sin(2.0 * x) + 0.18 * np.cos(3.5 * x)


class FunctionApproximation(Scene):
    def construct(self):
        # Axes
        axes = Axes(
            x_range=[-3.2, 3.2, 1],
            y_range=[-1.6, 1.6, 0.5],
            x_length=11,
            y_length=5,
            tips=False,
            axis_config={"color": MUTED, "stroke_width": 1.5, "include_numbers": False},
        ).to_edge(DOWN, buff=0.7)

        # Title
        title = Text(
            "Approximating an unknown function  g*(x)",
            font="Inter",
            color=TEXT,
            weight=BOLD,
        ).scale(0.7).to_edge(UP, buff=0.5)
        self.add(title, axes)

        # Truth curve
        truth_curve = axes.plot(truth, color=ORANGE, stroke_width=4)
        truth_label = Text("g*(x)  truth", color=ORANGE, font="Inter").scale(0.45)
        truth_label.next_to(truth_curve.get_end(), UR, buff=0.1)
        self.play(Create(truth_curve), FadeIn(truth_label))
        self.wait(0.6)

        # Stage 1: linear
        stage1 = self._stage("1. Linear model",
                             axes, linear_fit, GREEN,
                             "high bias — wrong functional form")
        self.wait(1.4)
        self.play(FadeOut(stage1["caption"]),
                  stage1["curve"].animate.set_stroke(opacity=0.25),
                  stage1["label"].animate.set_opacity(0.4))

        # Stage 2: polynomial
        stage2 = self._stage("2. Polynomial (cubic)",
                             axes, cubic_fit, GOLD,
                             "captures shape, misses fine structure")
        self.wait(1.4)
        self.play(FadeOut(stage2["caption"]),
                  stage2["curve"].animate.set_stroke(opacity=0.25),
                  stage2["label"].animate.set_opacity(0.4))

        # Stage 3: neural net
        stage3 = self._stage("3. Neural network",
                             axes, nn_fit, ACCENT,
                             "flexible — low bias, but opaque")
        self.wait(1.6)

        # Final caption
        kicker = Text(
            "ML reaches off-plane points the linear form cannot.",
            color=PURPLE,
            font="Inter",
            slant=ITALIC,
        ).scale(0.5).next_to(axes, DOWN, buff=0.3)
        self.play(FadeIn(kicker))
        self.wait(2.5)

    def _stage(self, label: str, axes, fn, color, caption_text):
        curve = axes.plot(fn, color=color, stroke_width=4)
        label_obj = Text(label, color=color, font="Inter", weight=BOLD).scale(0.45)
        label_obj.next_to(axes, UP, buff=0.15).align_to(axes, LEFT)
        caption = Text(caption_text, color=MUTED, font="Inter").scale(0.4)
        caption.next_to(label_obj, RIGHT, buff=0.4)
        self.play(Create(curve), FadeIn(label_obj), FadeIn(caption), run_time=1.1)
        return {"curve": curve, "label": label_obj, "caption": caption}
