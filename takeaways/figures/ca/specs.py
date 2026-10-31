"""The functions behind the CA K-map and circuit figures, in one place.

kmaps.py and circuits.py draw from these specs and assert the drawing equals
the function. `python3 specs.py` prints them as JSON for the key checker, which
confirms each `key` is the lesson's typed answer and equals the same function.

K-map: (name, lesson, vars, ones, terms, extras). Terms are the loops, written
as the key writes them; the loops are worked out from the terms. extras:
form="pos" (terms are sum terms, loops go round the 0s), dcs, rows/cols,
key=True (terms joined are the lesson's **Answer:**), minimal=False.

Circuit: (name, lesson, vars, outputs, extras). outputs is
[(out, outer, [(inner, literals), ...], ones)]: an outer gate fed by inner gates
(inner None = a literal wired straight in; outer None = the one inner gate is
the output). extras: wrong=True for MCQ distractors that must NOT equal ones.
"""

KMAPS = [
    ("km1-wrap", "kmaps-1", "abc", [0, 2], ["a'c'"], {"minimal": False}),
    ("km1-read", "kmaps-1", "wxyz", [4, 5, 10, 11, 14, 15], ["w'xy'", "wy"], {"rows": "wx", "cols": "yz"}),
    ("km1-corners", "kmaps-1", "wxyz", [0, 2, 8, 10], ["x'z'"], {"rows": "wx", "cols": "yz"}),
    ("km1-worked", "kmaps-1", "ABCD", [3, 6, 7, 8, 12, 14, 15], ["BC", "A'CD", "AC'D'"], {"key": True}),
    ("km1-battle", "kmaps-1", "xyz", [1, 3, 5, 6, 7], ["z", "xy"], {"key": True}),
    ("km2-prime", "kmaps-2", "ABCD", [1, 3, 5, 7, 13, 15], ["A'D", "BD"], {}),
    ("km2-epi", "kmaps-2", "abc", [0, 1, 2, 5], ["a'c'", "b'c"], {}),
    ("km2-choice", "kmaps-2", "ABCD", [0, 2, 3, 4, 7, 8, 9, 10, 11, 13, 14],
     ["A'C'D'", "A'CD", "AC'D", "ACD'", "B'D'", "B'C"], {"key": True}),
    ("km2-pos", "kmaps-2", "ABCD", [0, 1, 2, 3, 5, 7, 8, 9, 10, 11], ["(B' + D)", "(A' + B')"], {"form": "pos"}),
    ("km2-yourturn", "kmaps-2", "xyz", [1, 2, 3, 5, 7], ["(y + z)", "(x' + z)"], {"form": "pos", "key": True}),
    ("km2-dc", "kmaps-2", "ABCD", [2, 8, 10, 15], ["B'D'", "BCD"], {"dcs": [0, 1, 3, 7], "key": True}),
    ("km2-battle", "kmaps-2", "xyz", [0, 1, 3, 7], ["x'", "y"], {"dcs": [2, 6], "key": True}),
    ("ex1-i1", "exercises-1", "ABC", [4, 5, 6, 7], ["A"], {"key": True}),
    ("ex1-i2", "exercises-1", "ABC", [3, 5, 7], ["(A + B)", "C"], {"form": "pos", "key": True}),
    ("ex1-i5", "exercises-1", "ABC", [0, 2, 3, 5, 6, 7], ["B", "A'C'", "AC"], {"key": True}),
    ("ex1-i6", "exercises-1", "ABCD", [0, 1, 2, 3, 5, 7, 8, 10, 11, 14, 15], ["A'D", "B'D'", "AC"], {"key": True}),
    ("ex1-ii1", "exercises-1", "ABC", [1, 2, 3, 5, 7], ["C", "A'B"], {"key": True}),
    ("ex1-ii3", "exercises-1", "ABC", [3, 5, 6, 7], ["AB", "AC", "BC"], {"key": True}),
    ("ex1-div3", "exercises-1", "ABC", [0, 3, 6], ["A'B'C'", "A'BC", "ABC'"], {"key": True}),
    ("ex2-1", "exercises-2", "ABCD", [5, 7, 9, 11, 12, 13, 14, 15], ["AB", "AD", "BD"], {"key": True}),
    ("ex2-3c", "exercises-2", "ABC", [0, 1, 2, 6], ["A'B'", "BC'"], {"key": True}),
    ("ex2-3e", "exercises-2", "ABC", [0, 1, 2, 6], ["(B' + C')", "(A' + B)"], {"form": "pos", "key": True}),
    ("ex2-5", "exercises-2", "ABCD", [2, 3, 6, 7, 12, 13, 14, 15], ["A'C", "AB"], {"key": True}),
    ("mt-q3a", "midterm-exam", "xyz", [2, 3, 7], ["x'y", "yz"], {"key": True}),
    ("mt-q3c", "midterm-exam", "xyz", [1, 3, 4, 6], ["x'z", "xz'"], {}),
    ("mt-battle", "midterm-exam", "wxyz", [2, 3, 6, 7, 8, 9, 10, 11, 12, 14, 15],
     ["(w + y)", "(x' + y + z')"], {"form": "pos", "key": True}),
    ("cc1-prime", "combinational-1", "xyz", [2, 3, 5, 7], ["x'y", "xz"], {"key": True}),
    ("cc1-design", "combinational-1", "xyz", [3, 4, 5, 6], ["x'yz", "xy'", "xz'"], {"key": True}),
    ("cc1-battle", "combinational-1", "xyz", [1, 2, 3, 5, 7], ["z", "x'y"], {"key": True}),
]

# Midterm A1 Q2: f = prod M(2, 3, 6, 7, 14, 15) = (w + y')(x' + y').
F_A1 = [m for m in range(16) if m not in (2, 3, 6, 7, 14, 15)]
F1_2D = [1, 3, 6, 7]  # AB + A'C, both forms of Exercise Sheet 2 item 2

CIRCUITS = [
    ("mt-q2b-1", "midterm-exam", "wxyz", [("f", "OR", [("AND", ["w", "y'"]), ("AND", ["x'", "y'"])], F_A1)], {"wrong": True}),
    ("mt-q2b-2", "midterm-exam", "wxyz", [("f", "AND", [("OR", ["w", "y'"]), ("OR", ["x'", "y'"])], F_A1)], {}),
    ("mt-q2b-3", "midterm-exam", "wxyz", [("f", None, [("OR", ["w", "x'", "y'"])], F_A1)], {"wrong": True}),
    ("mt-q2b-4", "midterm-exam", "wxyz", [("f", "OR", [("OR", ["w", "y'"]), ("OR", ["x'", "y'"])], F_A1)], {"wrong": True}),
    ("mt-q2b-5", "midterm-exam", "wxyz", [("f", "AND", [("OR", ["w'", "y'"]), ("OR", ["x", "y'"])], F_A1)], {"wrong": True}),
    ("mt-q3", "midterm-exam", "xyz", [
        ("A", "OR", [("AND", ["x'", "y"]), ("AND", ["y", "z"])], [2, 3, 7]),
        ("B", "OR", [("AND", ["x'", "y'"]), ("AND", ["y'", "z"]), ("AND", ["x", "y", "z'"])], [0, 1, 5, 6]),
        ("C", "OR", [("AND", ["x'", "z"]), ("AND", ["x", "z'"])], [1, 3, 4, 6]),
    ], {}),
    ("ex1-ii1-c", "exercises-1", "ABC", [("F", "OR", [(None, ["C"]), ("AND", ["A'", "B"])], [1, 2, 3, 5, 7])], {}),
    ("ex1-ii2-c", "exercises-1", "ABCD", [("F", "OR", [
        ("AND", ["A'", "B'", "C'", "D'"]), ("AND", ["A'", "B'", "C", "D"]), ("AND", ["A'", "B", "C", "D'"]),
        ("AND", ["A", "B'", "C'", "D"]), ("AND", ["A", "B", "C'", "D'"]), ("AND", ["A", "B", "C", "D"]),
    ], [0, 3, 6, 9, 12, 15])], {}),
    ("ex1-ii3-c", "exercises-1", "ABC", [("F", "OR", [("AND", ["A", "B"]), ("AND", ["A", "C"]), ("AND", ["B", "C"])], [3, 5, 6, 7])], {}),
    ("ex2-2d-f1", "exercises-2", "ABC", [("F_1", "OR", [("AND", ["A", "B"]), ("AND", ["A'", "C"]), ("AND", ["B", "C"])], F1_2D)], {}),
    ("ex2-2d-f2", "exercises-2", "ABC", [("F_2", "AND", [("OR", ["A", "C"]), ("OR", ["A'", "B"]), ("OR", ["B", "C"])], F1_2D)], {}),
    ("cc1-prime-c", "combinational-1", "xyz", [("F", "OR", [("AND", ["x'", "y"]), ("AND", ["x", "z"])], [2, 3, 5, 7])], {}),
    ("cc1-design-c", "combinational-1", "xyz", [("F", "OR", [("AND", ["x'", "y", "z"]), ("AND", ["x", "y'"]), ("AND", ["x", "z'"])], [3, 4, 5, 6])], {}),
]

if __name__ == "__main__":
    import json
    print(json.dumps({"kmaps": KMAPS, "circuits": CIRCUITS}))
