#!/usr/bin/env python3
"""Render one Dojo figure script to SVG (and optionally a PNG preview).

    python .claude/skills/playdeck-dojo/figures/render.py path/to/fig.py [--png]

Writes path/to/fig.svg (and fig.png) and prints the SVG path and size.
The script imports `playdeck_fig`; this runner puts the kit on sys.path.
"""

import os
import runpy
import sys

here = os.path.dirname(os.path.abspath(__file__))


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        print(__doc__.strip(), file=sys.stderr)
        return 1
    script = os.path.abspath(args[0])
    stem = os.path.splitext(script)[0]
    os.environ["PLAYDECK_FIG_OUT"] = stem
    os.environ["PLAYDECK_FIG_PNG"] = "1" if "--png" in sys.argv else "0"
    sys.path.insert(0, here)
    sys.path.insert(1, os.path.dirname(script))  # lets a script import a helper next to it
    runpy.run_path(script, run_name="__main__")
    svg = stem + ".svg"
    if not os.path.exists(svg):
        print(f"{script} did not call Plot.save()", file=sys.stderr)
        return 1
    print(f"{svg}  ({os.path.getsize(svg) // 1024} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
