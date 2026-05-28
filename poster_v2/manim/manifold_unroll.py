"""
manifold_unroll.py — optional animation (S2).

Classic Swiss-roll dataset embedded in 3D, unrolled into 2D by manifold learning.
Visual metaphor for "ML finds the curved structure that linear models can't."

Render:
  manim -qh manifold_unroll.py SwissRollUnroll
"""

from manim import *
import numpy as np

BG     = "#0a0e14"
ACCENT = "#5cabff"
GREEN  = "#4dd384"
PURPLE = "#c089ff"
TEXT   = "#e8edf3"
MUTED  = "#8b9aab"

config.background_color = BG
config.frame_width = 16
config.frame_height = 9
config.pixel_width = 1920
config.pixel_height = 1080


def swiss_roll(n=300, seed=0):
    rng = np.random.default_rng(seed)
    t = 1.5 * np.pi * (1 + 2 * rng.random(n))
    h = 4 * rng.random(n) - 2
    x = t * np.cos(t)
    y = h
    z = t * np.sin(t)
    return np.stack([x, y, z], axis=1), t


class SwissRollUnroll(ThreeDScene):
    def construct(self):
        self.set_camera_orientation(phi=70 * DEGREES, theta=-45 * DEGREES, zoom=0.65)

        points, t = swiss_roll(n=350)
        cmap = lambda v: interpolate_color(BLUE_D, RED_D, (v - t.min()) / (t.max() - t.min()))

        dots = VGroup(*[
            Dot3D(point=points[i] * 0.18, radius=0.05, color=cmap(t[i]))
            for i in range(len(points))
        ])

        title = Text("Manifold Learning: Swiss Roll → flat",
                     font="Inter", color=TEXT, weight=BOLD).scale(0.6).to_corner(UL)
        self.add_fixed_in_frame_mobjects(title)

        self.play(FadeIn(dots, run_time=1.5))
        self.begin_ambient_camera_rotation(rate=0.25)
        self.wait(2.5)
        self.stop_ambient_camera_rotation()

        # Unroll: map (x,y,z) -> (t, h) using known parameterization
        unrolled = []
        for i, p in enumerate(points):
            new = np.array([0.25 * t[i] - 2.2, p[1] * 0.18, 0])
            unrolled.append(new)

        self.move_camera(phi=0, theta=-90 * DEGREES, zoom=0.8, run_time=2.0)
        self.play(
            *[d.animate.move_to(unrolled[i]) for i, d in enumerate(dots)],
            run_time=2.5,
        )

        caption = Text("the latent structure was always 2D",
                       color=PURPLE, font="Inter", slant=ITALIC).scale(0.45)
        caption.to_edge(DOWN, buff=0.5)
        self.add_fixed_in_frame_mobjects(caption)
        self.play(FadeIn(caption))
        self.wait(2.5)
