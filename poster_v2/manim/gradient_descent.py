"""
gradient_descent.py — optional animation (S2/S3).

A ball rolls down a 2D loss landscape into the global minimum.
First with no regularization (overshoot/oscillate), then regularized (smooth).

Render:
  manim -qh gradient_descent.py GradientDescent
"""

from manim import *
import numpy as np

BG     = "#0a0e14"
ACCENT = "#5cabff"
ORANGE = "#ff8466"
GREEN  = "#4dd384"
TEXT   = "#e8edf3"
MUTED  = "#8b9aab"

config.background_color = BG
config.frame_width = 16
config.frame_height = 9
config.pixel_width = 1920
config.pixel_height = 1080


def loss(x: float) -> float:
    return 0.6 * (x - 0.2) ** 2 + 0.4 * np.sin(2.8 * x) + 1.5


class GradientDescent(Scene):
    def construct(self):
        axes = Axes(
            x_range=[-3, 3, 1],
            y_range=[0, 4, 1],
            x_length=12,
            y_length=5,
            tips=False,
            axis_config={"color": MUTED, "stroke_width": 1.5, "include_numbers": False},
        ).to_edge(DOWN, buff=0.7)

        title = Text("Gradient Descent on a Loss Landscape",
                     font="Inter", color=TEXT, weight=BOLD).scale(0.7).to_edge(UP, buff=0.5)
        landscape = axes.plot(loss, color=ACCENT, stroke_width=3)
        self.add(title, axes, landscape)

        # Trajectory 1 — vanilla GD (overshoot)
        x = -2.4
        lr = 0.42
        traj = [x]
        for _ in range(28):
            grad = (loss(x + 0.01) - loss(x - 0.01)) / 0.02
            x = x - lr * grad
            x = max(min(x, 2.8), -2.8)
            traj.append(x)

        ball = Dot(axes.c2p(traj[0], loss(traj[0])), color=ORANGE, radius=0.13)
        path1 = TracedPath(ball.get_center, stroke_color=ORANGE, stroke_width=2.5,
                           dissipating_time=2.0)
        self.add(ball, path1)
        lbl1 = Text("Vanilla GD — overshoots", color=ORANGE, font="Inter").scale(0.42)
        lbl1.to_edge(UP, buff=1.2)
        self.play(FadeIn(lbl1))

        for xv in traj[1:]:
            self.play(ball.animate.move_to(axes.c2p(xv, loss(xv))), run_time=0.10,
                      rate_func=linear)
        self.wait(0.5)

        # Reset for trajectory 2 — regularized (smaller lr)
        self.play(FadeOut(ball), FadeOut(lbl1), FadeOut(path1))

        x = -2.4
        lr = 0.12
        traj2 = [x]
        for _ in range(60):
            grad = (loss(x + 0.01) - loss(x - 0.01)) / 0.02
            x = x - lr * grad
            traj2.append(x)

        ball2 = Dot(axes.c2p(traj2[0], loss(traj2[0])), color=GREEN, radius=0.13)
        path2 = TracedPath(ball2.get_center, stroke_color=GREEN, stroke_width=2.5)
        self.add(ball2, path2)
        lbl2 = Text("Regularized — smooth convergence", color=GREEN, font="Inter").scale(0.42)
        lbl2.to_edge(UP, buff=1.2)
        self.play(FadeIn(lbl2))

        for xv in traj2[1:]:
            self.play(ball2.animate.move_to(axes.c2p(xv, loss(xv))), run_time=0.05,
                      rate_func=linear)
        self.wait(2.0)
