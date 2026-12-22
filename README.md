# Inkorama render
Renders stories made with the Inkorama Animation skill by GrowKaz (unmodified copy in `inkorama-animation/`, see its LICENSE).

Edit `render.json` and push. Modes: `sheet`, `stills` (needs `times`), `strip` (two `times`), `video` (split over runners, sound added).
`sheet` takes an optional `per` (frames for every shot) and `times` for full-size stills next to it. A project's own `fx.py` adds sound effects.
Optional `dur` cuts the video at that many seconds.
Results land in the release named `out-<project>`.
