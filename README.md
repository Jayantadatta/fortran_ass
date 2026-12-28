# Fortran Assignments (AMTH 250, Math Lab II)

Easy Fortran 90 programs for Assignments 1 to 7.
Department of Applied Mathematics, University of Dhaka, Second Year B.S. (Honors) 2025-2026.

Every question has its own folder with the program (`.f90`), the input file (`in...txt`, where the question needs input) and the output file (`out...txt`) produced by that program.

```
Assignment-1/Question-1/ ... Question-6/     (a1qY.f90, in1qY.txt, out1qY.txt)
Assignment-2/Question-1/ ... Question-5/     (a2qY.f90, out2qY.txt)
Assignment-3/Question-1/ ... Question-4/     (a3qY.f90, in_a3qY.txt, out_a3qY.txt)
Assignment-4/Question-1/ ... Question-11/    (a4qY.f90, in4qY.txt, out4qY.txt)
Assignment-5/Question-1/ ... Question-5/     (a5qY.f90, in_a5qY.txt, out_a5qY.txt)
Assignment-6/Question-1/ ... Question-4/     (a6qY.f90, in_a6qY.txt, out_a6qY.txt)
Assignment-7/Question-1/ ... Question-6/     (a7qY.f90, in7qY.txt, out7qY.txt)
```

File names follow each assignment sheet.

## How to run

Open a terminal inside a question folder, so the program finds its input file there.

```
gfortran a1q1.f90 -o run
./run          (Windows: run.exe)
```

In Code::Blocks: save the program as `.f90`, keep the input file in the same folder as the program, then Build and Run (F9). Open the `out...` file to see the result.

## Notes

- Assignment 1 Q3 writes the three matrix files `a1q3_F.txt`, `a1q3_E.txt`, `a1q3_ES.txt`; mean, maximum and minimum go to `out1q3.txt`. The matrix is random, so the numbers change if the random generator is seeded differently.
- Assignment 2 Q1 stops when the half-width of the bracketing interval is below 1e-4. Q2 stops when two successive iterates differ by less than 0.5e-6. Q3, Q4 and Q5 stop when `|Pn - Pn-1|` is below 1e-5, 1e-4 and 0.5e-5.
- Assignment 2 Q5 lists four initial guesses, so the output has four tables (the sheet says three). The equation has two real roots: 0.61906 and 1.51213.
- Assignment 4 Q2 uses three variables W (warm), H (home) and AC (AC on): A = AC -> (W and H), B = (not W or not H) -> not AC.
- Assignment 6 Q1 uses a random list, so the numbers change on every run. In Q2 and Q3 the vertices are numbered (a = 1, b = 2, ...).
- Assignment 7 Q4: the sheet prints the 4th equation as x2 + 15x3 - x5 = 18, which cannot be made diagonally dominant, so 15x4 is used. The unnumbered SOR problem is Q6.


## Online version

The practice lab also runs as a website (deployed on Vercel from this repo). Code is compiled and run online by Compiler Explorer (godbolt.org, gfortran 14.2), and progress is saved in your browser. Every check is kept in **My saves** (right panel), you can name your own versions (Ctrl+Shift+S), give keyboard input in the **Program input** tab, and move everything to another device with **File > Download backup / Load backup**. Locally, `practice/Start Practice.bat` still uses your own gfortran.

## Practice lab

`practice/` is a small Code::Blocks-style practice page for these programs: type a solution, press F9 to build and run it with gfortran, and check the output against the `out...` file. It has copy-type, fill-the-gaps and exam modes, plus a timed mock exam.

To use it on Windows, with Node.js and gfortran (or Code::Blocks) installed, double-click `practice/Start Practice.bat`. It runs on your own computer only.

## For Using Practice Lab: 
1.Install Node.js and Code::Blocks (the version with MinGW/gfortran).

2.Open https://github.com/Jayantadatta/fortran_ass, click Code → Download ZIP, and extract it.

3.Open the practice folder and double-click Start Practice.bat.

4.Keep the black window open and practise in the window that appears.

(It works on Windows only.)
