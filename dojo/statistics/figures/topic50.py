"""Figures for topic 50 (stem-leaf-and-histograms). Run: python3 topic50.py  ->  out/*.svg + out/topic50.json"""

import json
import os

import stats_fig as f

F = []  # (name, alt)


def hist(name, lo, w, freqs, alt, **kw):
    f.histogram(name, lo, w, freqs, **kw)
    F.append((name, alt))


def poly(name, lo, w, freqs, alt, **kw):
    f.polygon(name, lo, w, freqs, **kw)
    F.append((name, alt))


def dots(name, counts, alt, **kw):
    f.dotplot(name, counts, **kw)
    F.append((name, alt))


# ---------------------------------------------------------------- lesson: histograms and polygons
hist("t50-l-hist-ex", 40, 10, [2, 5, 9, 7, 4, 1], "Histogram of settling times: touching bars over 40 to 100 ms with heights 2, 5, 9, 7, 4, 1", xlabel="ms")
hist("t50-l-hist-cum", 40, 10, [2, 7, 16, 23, 27, 28], "A wrong histogram that plots cumulative frequencies 2, 7, 16, 23, 27, 28 instead of the class frequencies", xlabel="ms", ystep=5)
hist("t50-l-hist-c1", 20, 5, [3, 7, 10, 6, 3], "Histogram of lengths: bars over 20 to 45 mm with heights 3, 7, 10, 6, 3", xlabel="mm")
hist("t50-l-hist-c1b", 100, 10, [4, 9, 12, 8, 2, 1], "Histogram of voltages: bars over 100 to 160 V with heights 4, 9, 12, 8, 2, 1", xlabel="V")
poly("t50-l-poly-ex", 0, 10, [2, 9, 6, 3, 5, 8, 3], "Frequency polygon of start-up times with peaks at 15 s (frequency 9) and 55 s (frequency 8)", xlabel="s")
poly("t50-l-poly-c1", 0, 10, [1, 3, 8, 12, 7, 4, 1], "Frequency polygon with a single peak at 35 min, frequency 12", xlabel="min")
poly("t50-l-poly-c1b", 0, 10, [4, 7, 5, 2, 6, 10, 3], "Frequency polygon with peaks at 15 (frequency 7) and 55 (frequency 10)", xlabel="min")
hist("t50-l-hist-cluster", 0, 10, [5, 10, 7, 0, 0, 0, 0, 1], "Histogram with tall bars over 0 to 30, no bars from 30 to 70, and one short bar over 70 to 80", xlabel="min")
hist("t50-l-hist-cluster-c1", 0, 10, [0, 0, 2, 8, 10, 6, 0, 0, 0, 1], "Histogram with bars over 20 to 60 and one lone short bar over 90 to 100", xlabel="x")
hist("t50-l-hist-cluster-c1b", 0, 10, [1, 0, 0, 0, 6, 12, 9, 5], "Histogram with one short bar over 0 to 10, empty classes from 10 to 40, then bars over 40 to 80", xlabel="x")

# shape tutorial and items
hist("t50-shape-sym", 0, 10, [1, 3, 7, 10, 7, 3, 1], "Symmetric histogram with a single central peak", xlabel="x")
hist("t50-shape-right", 0, 10, [3, 12, 9, 5, 2, 1, 1], "Right-skewed histogram: tallest bar near the left, long tail to the right", xlabel="x")
hist("t50-shape-left", 0, 10, [1, 1, 2, 5, 9, 12, 3], "Left-skewed histogram: tallest bar near the right, long tail to the left", xlabel="x")
hist("t50-shape-bi", 0, 10, [3, 8, 5, 2, 6, 9, 2], "Bimodal histogram with peaks over 10 to 20 and 50 to 60", xlabel="x")
hist("t50-shape-uni", 0, 10, [6, 7, 6, 7, 6, 6], "Roughly flat histogram: all bars have similar heights", xlabel="x")
hist("t50-shape-right-b", 0, 5, [2, 9, 12, 7, 4, 2, 1, 1], "Right-skewed histogram of wait times in minutes", xlabel="min")
hist("t50-shape-left-b", 60, 5, [1, 2, 3, 5, 9, 13, 4], "Left-skewed histogram with a long tail toward low values", xlabel="x")
hist("t50-shape-sym-b", 10, 5, [2, 5, 9, 12, 8, 4, 1], "Symmetric single-peak histogram over 10 to 45", xlabel="x")

# ---------------------------------------------------------------- lesson: dot plots
dots("t50-l-dot-out-ex", {26: 1, 27: 2, 28: 3, 29: 3, 30: 2, 31: 1, 32: 1, 62: 1}, "Dot plot with a main group from 26 to 32 and one dot far to the right at 62", tick_step=4, lo=26, hi=62, xlabel="%")
dots("t50-l-dot-out-c1", {8: 1, 10: 2, 11: 3, 12: 3, 13: 2, 14: 1, 31: 1, 33: 1}, "Dot plot with a main group from 8 to 14 and two dots at 31 and 33", tick_step=2, lo=8, hi=34)
dots("t50-l-dot-out-c1b", {2: 1, 19: 1, 20: 3, 21: 3, 22: 2, 23: 2, 24: 1}, "Dot plot with a main group from 19 to 24 and one dot far to the left at 2", tick_step=2, lo=2, hi=24)
dots("t50-l-dot-left-ex", {3: 1, 5: 1, 6: 2, 7: 3, 8: 5, 9: 6, 10: 4}, "Dot plot with most dots at 8 to 10 and a tail stretching left toward 3", tick_step=1, lo=3, hi=10)
dots("t50-l-dot-right-c2", {1: 5, 2: 6, 3: 3, 4: 2, 5: 1, 6: 1}, "Dot plot with most dots at 1 and 2 and a tail stretching right toward 6", tick_step=1, lo=1, hi=6)
dots("t50-l-dot-sym-c2b", {2: 1, 3: 2, 4: 4, 5: 5, 6: 4, 7: 2, 8: 1}, "Dot plot with a tallest stack at 5 and matching tails on both sides", tick_step=1, lo=2, hi=8)
dots("t50-l-dot-mm-ex", {6: 1, 8: 2, 10: 4, 12: 5, 14: 4, 16: 2, 18: 1}, "Symmetric dot plot from 6 to 18 with its tallest stack at 12", tick_step=2, lo=6, hi=18)
dots("t50-l-dot-mm-c3", {20: 1, 24: 3, 28: 5, 32: 3, 36: 1}, "Symmetric dot plot from 20 to 36 with its tallest stack at 28", tick_step=4, lo=20, hi=36)
dots("t50-l-dot-mm-c3b", {10: 1, 15: 2, 20: 3, 25: 3, 30: 2, 35: 1}, "Symmetric dot plot from 10 to 35 with dots at 10, 15, 20, 25, 30, 35", tick_step=5, lo=10, hi=35)
dots("t50-l-dot-loc-ex", {5: 1, 15: 2, 20: 3, 25: 5, 30: 6, 35: 5}, "Dot plot from 5 to 35 with most dots at 25 to 35 and a tail to the left", tick_step=5, lo=5, hi=35)
dots("t50-l-dot-loc-c4", {1: 6, 2: 5, 3: 3, 4: 2, 5: 1, 6: 1}, "Dot plot from 1 to 6 with most dots at 1 and 2 and a tail to the right", tick_step=1, lo=1, hi=6)
dots("t50-l-dot-loc-c4b", {10: 1, 20: 1, 30: 2, 40: 4, 50: 6, 60: 5}, "Dot plot from 10 to 60 with most dots at 40 to 60 and a tail to the left", tick_step=10, lo=10, hi=60)

# ---------------------------------------------------------------- practice: frequency polygons and histograms
poly("t50-p-poly-sym", 0, 10, [1, 4, 9, 13, 9, 4, 1], "Frequency polygon, symmetric with a single peak at 35", xlabel="x")
poly("t50-p-poly-right", 0, 10, [3, 12, 9, 5, 2, 1], "Frequency polygon with its peak at 15 and a tail stretching right", xlabel="x")
poly("t50-p-poly-bi", 0, 10, [3, 8, 5, 2, 6, 9, 2], "Frequency polygon with peaks at 15 and 55", xlabel="x")
poly("t50-p-poly-flat", 0, 10, [6, 7, 6, 7, 6, 6], "Frequency polygon with all points at nearly the same height", xlabel="x")
poly("t50-p-poly-left", 0, 10, [1, 2, 5, 9, 12, 3], "Frequency polygon with its peak at 45 and a tail stretching left", xlabel="x")
hist("t50-p-hist-c1", 0, 10, [1, 3, 6, 10, 9, 5, 2], "Histogram over 0 to 70 with the tallest bars over 30 to 50", xlabel="ms")
hist("t50-p-hist-c2", 20, 5, [2, 5, 8, 11, 7, 3], "Histogram over 20 to 50 with the tallest bar over 35 to 40", xlabel="g")
hist("t50-p-hist-g1", 0, 10, [0, 1, 0, 0, 0, 0, 4, 9, 8, 3], "Histogram with one short bar over 10 to 20, empty classes from 20 to 60, then tall bars over 60 to 100", xlabel="x")
hist("t50-p-hist-g2", 0, 10, [6, 9, 5, 0, 0, 0, 0, 1], "Histogram with bars over 0 to 30, empty classes from 30 to 70, and one short bar over 70 to 80", xlabel="x")
hist("t50-p-hist-g3", 0, 10, [3, 8, 6, 0, 0, 5, 9, 4], "Histogram with two groups of bars, over 0 to 30 and over 50 to 80, and empty classes between", xlabel="x")
hist("t50-p-hist-g4", 0, 10, [2, 7, 12, 9, 6, 3, 0, 0, 0, 0, 1], "Histogram with bars over 0 to 60, empty classes from 60 to 100, and one short bar over 100 to 110", xlabel="x")

# ---------------------------------------------------------------- practice: dot plots
dots("t50-p-dot-out-1", {12: 1, 14: 2, 15: 3, 16: 2, 17: 2, 18: 1, 41: 1}, "Dot plot with a main group from 12 to 18 and one dot at 41", tick_step=5, lo=10, hi=45)
dots("t50-p-dot-out-2", {3: 1, 24: 2, 25: 3, 26: 3, 27: 2, 28: 1, 52: 1}, "Dot plot with a main group from 24 to 28, one dot at 3 and one dot at 52", tick_step=5, lo=0, hi=55)
dots("t50-p-dot-out-3", {20: 1, 50: 1, 51: 2, 52: 3, 53: 2, 54: 2, 55: 1, 56: 1, 85: 1, 90: 1}, "Dot plot with a main group from 50 to 56 and separate dots at 20, 85 and 90", tick_step=10, lo=20, hi=90)
dots("t50-p-dot-out-4", {4: 1, 5: 2, 6: 3, 7: 3, 8: 3, 9: 2, 10: 2, 11: 1, 12: 1}, "Dot plot with dots spread continuously from 4 to 12 and no separated dots", tick_step=1, lo=4, hi=12)
dots("t50-p-dot-left-1", {1: 1, 2: 1, 3: 2, 4: 1, 5: 3, 6: 4, 7: 5, 8: 3}, "Dot plot with most dots at 6 to 8 and a tail to the left toward 1", tick_step=1, lo=1, hi=8)
dots("t50-p-dot-right-1", {1: 3, 2: 5, 3: 4, 4: 3, 5: 1, 6: 2, 7: 1, 8: 1}, "Dot plot with most dots at 1 to 3 and a tail to the right toward 8", tick_step=1, lo=1, hi=8)
dots("t50-p-dot-sym-1", {2: 1, 3: 2, 4: 3, 5: 4, 6: 3, 7: 2, 8: 1}, "Dot plot with tallest stack at 5 and mirror-image tails from 2 to 8", tick_step=1, lo=2, hi=8)
dots("t50-p-dot-sym-2", {10: 2, 15: 3, 20: 3, 25: 3, 30: 2}, "Dot plot with dots at 10, 15, 20, 25 and 30, mirror-image about 20", tick_step=5, lo=10, hi=30)
dots("t50-p-dot-left-2", {2: 1, 3: 1, 4: 2, 5: 3, 6: 5, 7: 6}, "Dot plot with most dots at 6 and 7 and a tail to the left toward 2", tick_step=1, lo=2, hi=7)
dots("t50-p-dot-right-2", {1: 6, 2: 5, 3: 3, 4: 2, 5: 1, 6: 1}, "Dot plot with most dots at 1 and 2 and a tail to the right toward 6", tick_step=1, lo=1, hi=6)
dots("t50-p-dot-mm-1", {12: 1, 14: 3, 16: 4, 18: 5, 20: 4, 22: 3, 24: 1}, "Symmetric dot plot from 12 to 24 with its tallest stack at 18", tick_step=2, lo=12, hi=24)
dots("t50-p-dot-mm-2", {10: 1, 20: 2, 30: 3, 45: 3, 55: 2, 65: 1}, "Symmetric dot plot with dots at 10, 20, 30, 45, 55 and 65", tick_step=10, lo=10, hi=70)
dots("t50-p-dot-mm-3", {5: 2, 6: 4, 7: 6, 8: 4, 9: 2}, "Symmetric dot plot from 5 to 9 with its tallest stack at 7", tick_step=1, lo=5, hi=9)
dots("t50-p-dot-mm-4", {64: 1, 66: 2, 68: 4, 70: 5, 72: 4, 74: 2, 76: 1}, "Symmetric dot plot from 64 to 76 with its tallest stack at 70", tick_step=2, lo=64, hi=76)

dots("t50-p-dot-out-5", {18: 1, 40: 1, 41: 2, 42: 3, 43: 3, 44: 2, 45: 1, 46: 1}, "Dot plot with a main group from 40 to 46 and one dot far to the left at 18", tick_step=5, lo=15, hi=50)
dots("t50-p-dot-right-3", {20: 6, 25: 5, 30: 4, 35: 2, 40: 2, 45: 1}, "Dot plot from 20 to 45 with most dots at 20 and 25 and a tail to the right", tick_step=5, lo=20, hi=45)
dots("t50-p-dot-mm-5", {25: 1, 30: 2, 35: 3, 40: 3, 45: 3, 50: 2, 55: 1}, "Symmetric dot plot from 25 to 55 with dots stacked 1, 2, 3, 3, 3, 2, 1 at 25, 30, 35, 40, 45, 50, 55", tick_step=5, lo=25, hi=55)

json.dump([{"name": n, "alt": a} for n, a in F], open(os.path.join(f.OUT, "topic50.json"), "w"), indent=1)
print(len(F), "figures")
