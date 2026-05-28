"""
bias_variance.py — S3 supplementary animation.

Total prediction error decomposed across model complexity:
    Total Error = Bias² + Variance + Irreducible Noise

Bias² falls as complexity grows; variance rises; noise is flat.
The sum forms a U — the bias-variance tradeoff.

Render:
  manim -qh bias_variance.py BiasVarianceDecomp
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


def bias_sq(x):   return 1.4 * np.exp(-1.2 * x)            # high at low complexity
def variance(x):  return 0.18 * np.exp(0.55 * x) - 0.18    # rises with complexity
def noise(x):     return 0.35 + 0 * x                       # constant
def total(x):     return bias_sq(x) + variance(x) + noise(x)


class BiasVarianceDecomp(Scene):
    def construct(self):
        axes = Axes(
            x_range=[0, 4.5, 1],
            y_range=[0, 2.6, 0.5],
            x_length=11,
            y_length=5,
            tips=False,
            axis_config={"color": MUTED, "stroke_width": 1.5, "include_numbers": False},
        ).to_edge(DOWN, buff=0.7)
        x_label = Text("Model Complexity →", color=MUTED, font="Inter").scale(0.45)
        x_label.next_to(axes.x_axis.get_end(), DOWN, buff=0.2)
        y_label = Text("Error", color=MUTED, font="Inter").scale(0.45)
        y_label.rotate(90 * DEGREES).next_to(axes.y_axis.get_end(), LEFT, buff=0.2)

        title = Text("Bias–Variance Decomposition",
                     font="Inter", color=TEXT, weight=BOLD).scale(0.7).to_edge(UP, buff=0.5)
        self.add(title, axes, x_label, y_label)

        # Build curves one at a time
        bias_curve = axes.plot(bias_sq, color=ORANGE, stroke_width=4, x_range=[0.05, 4.5])
        bias_lbl = Text("Bias²  (mechanistic models)", color=ORANGE, font="Inter").scale(0.4)
        bias_lbl.next_to(axes.c2p(0.6, bias_sq(0.6)), UR, buff=0.05)
        self.play(Create(bias_curve), FadeIn(bias_lbl), run_time=1.4)
        self.wait(0.6)

        var_curve = axes.plot(variance, color=ACCENT, stroke_width=4, x_range=[0.05, 4.5])
        var_lbl = Text("Variance  (overfitting / ML)", color=ACCENT, font="Inter").scale(0.4)
        var_lbl.next_to(axes.c2p(4.0, variance(4.0)), UL, buff=0.05)
        self.play(Create(var_curve), FadeIn(var_lbl), run_time=1.4)
        self.wait(0.6)

        noise_curve = axes.plot(noise, color=MUTED, stroke_width=3, x_range=[0.05, 4.5])
        noise_lbl = Text("Irreducible noise", color=MUTED, font="Inter").scale(0.4)
        noise_lbl.next_to(axes.c2p(2.0, 0.35), DOWN, buff=0.1)
        self.play(Create(noise_curve), FadeIn(noise_lbl), run_time=1.0)
        self.wait(0.4)

        # Total = U
        total_curve = axes.plot(total, color=PURPLE, stroke_width=5, x_range=[0.05, 4.5])
        total_lbl = Text("Total prediction error", color=PURPLE, font="Inter",
                         weight=BOLD).scale(0.45)
        total_lbl.next_to(axes.c2p(2.5, total(2.5)), UR, buff=0.1)
        self.play(Create(total_curve), FadeIn(total_lbl), run_time=1.6)
        self.wait(0.6)

        # Sweet spot marker
        sweet_x = 1.55
        sweet_dot = Dot(axes.c2p(sweet_x, total(sweet_x)), color=GREEN, radius=0.09)
        sweet_lbl = Text("hybrid sweet spot",
                         color=GREEN, font="Inter", weight=BOLD).scale(0.42)
        sweet_lbl.next_to(sweet_dot, DOWN, buff=0.18)
        self.play(FadeIn(sweet_dot, scale=0.5), FadeIn(sweet_lbl))
        self.wait(2.5)
