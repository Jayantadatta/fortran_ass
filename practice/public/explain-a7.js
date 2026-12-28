// Assignment 7: linear systems (elimination, LU, iterative methods).
window.EXPLAIN = Object.assign(window.EXPLAIN || {}, {
  a7q1: {
    logic: [
      `Write each system as an <b>augmented matrix</b>: the coefficients plus the right side as a 4th column.`,
      `Use row 1 to make the numbers below it in column 1 zero. Then use row 2 to make the number below it in column 2 zero.`,
      `Now look only at the <b>last row</b>. It says: (something) &times; x3 = (something).`,
      `<b>Number &times; x3 = number</b>: x3 can be found, so there is a <b>unique</b> solution. Find x3, then x2, then x1 (part a: A = 3, B = 0, C = 1).`,
      `<b>0 = 0</b>: always true, tells nothing. <b>Infinitely many</b> solutions (part b: the three equations are the same one times 1, 2, 3).`,
      `<b>0 = nonzero</b>: impossible. <b>No solution</b> (part c: 0 = &minus;3).`,
    ],
    basics: {
      en: [
        `<b>Augmented matrix:</b> 2A &minus; B + 3C = 9 becomes the row <code>2 -1 3 9</code>.`,
        `<b>Eliminate:</b> row i = row i &minus; (a(i,k)/a(k,k)) &times; row k. This makes a(i,k) zero and does not change the answer.`,
        `<b>a(i,:)</b> means the whole row i, so one line changes the whole row.`,
        `<b>Back substitution:</b> the last row has one unknown. Find it, put it into the row above, and go up.`,
        `<b>Zero test:</b> real numbers are not exact, so "is zero" is written <code>abs(x) &lt; 1d-9</code>.`,
      ],
      bn: [
        `<b>Augmented matrix:</b> 2A &minus; B + 3C = 9 হয়ে যায় row <code>2 -1 3 9</code>।`,
        `<b>Eliminate:</b> row i = row i &minus; (a(i,k)/a(k,k)) &times; row k। এতে a(i,k) শূন্য হয়, উত্তর বদলায় না।`,
        `<b>a(i,:)</b> মানে পুরো row i, তাই এক লাইনেই পুরো row বদলায়।`,
        `<b>Back substitution:</b> শেষ row-এ একটাই unknown। সেটা বের করে উপরের row-এ বসাও, এভাবে উপরে যাও।`,
        `<b>শূন্য কিনা দেখা:</b> real number একদম exact না, তাই লিখি <code>abs(x) &lt; 1d-9</code>।`,
      ],
    },
    en: [
      `<code>do t = 1, 3</code> runs parts a, b, c. <code>read(10,*) (a(i,:), i = 1, 3)</code> reads the three rows.`,
      `<code>do k = 1, 2</code>: k is the pivot row. If the pivot is 0 (parts b and c), <code>cycle</code> skips it, so there is no division by 0.`,
      `<code>a(i,:) = a(i,:) - a(i,k)/a(k,k)*a(k,:)</code> is the elimination line. Learn this one well; Q2 and Q5 use it too.`,
      `<code>a(3,3)</code> not zero: unique. Else <code>a(3,4)</code> not zero: no solution. Else: infinitely many.`,
      `Back substitution: <code>x = 0</code>, then for i = 3, 2, 1: <code>x(i) = (a(i,4) - sum(a(i,1:3)*x))/a(i,i)</code>. The x not found yet are still 0, so they add nothing.`,
      `Part b prints x1 = 2.3333 &minus; 0.3333 x2 + 0.6667 x3; x2 and x3 can be any numbers.`,
      `<b>Limit:</b> there is no row swap here, which is enough for these three systems. If a pivot is 0 but a row below has a number there, swap first as in Q2.`,
    ],
    bn: [
      `<code>do t = 1, 3</code> part a, b, c চালায়। <code>read(10,*) (a(i,:), i = 1, 3)</code> তিনটা row পড়ে।`,
      `<code>do k = 1, 2</code>: k হলো pivot row। Pivot 0 হলে (part b, c) <code>cycle</code> সেটা বাদ দেয়, তাই 0 দিয়ে ভাগ হয় না।`,
      `<code>a(i,:) = a(i,:) - a(i,k)/a(k,k)*a(k,:)</code> হলো elimination-এর লাইন। এটা ভালো করে শেখো; Q2 আর Q5-এও লাগে।`,
      `<code>a(3,3)</code> শূন্য না হলে unique। নাহলে <code>a(3,4)</code> শূন্য না হলে no solution। নাহলে infinitely many।`,
      `Back substitution: <code>x = 0</code>, তারপর i = 3, 2, 1: <code>x(i) = (a(i,4) - sum(a(i,1:3)*x))/a(i,i)</code>। যে x এখনও বের হয়নি সেটা 0, তাই কিছু যোগ হয় না।`,
      `Part b-তে আসে x1 = 2.3333 &minus; 0.3333 x2 + 0.6667 x3; x2 আর x3 যেকোনো সংখ্যা।`,
      `<b>সীমা:</b> এখানে row swap নেই, এই তিনটা system-এ লাগেও না। Pivot 0 কিন্তু নিচের row-এ সংখ্যা থাকলে আগে Q2-এর মতো swap করতে হবে।`,
    ],
  },
  a7q2: {
    logic: [
      `Same elimination as Q1, with one extra step: before clearing column k, bring the row with the <b>biggest |number|</b> in that column up to row k. That is <b>partial pivoting</b>.`,
      `Why: dividing by a small pivot (like 0.15) makes rounding errors grow.`,
      `The sheet wants every step, so print the swap, every multiplier m, and the matrix after each step.`,
      `The right side is &radic;&pi;, e<sup>&minus;1</sup>, &radic;2, &minus;ln 2. The program computes these; the file has only the coefficients.`,
      `Then back substitution, exactly as in Q1: x = (0.165095, 0.049483, &minus;0.001139, 0.017317).`,
    ],
    basics: {
      en: [
        `<b>Swap two rows</b> needs a helper: row = a(k,:), a(k,:) = a(p,:), a(p,:) = row.`,
        `<b>maxloc(abs(a(k:4,k)), 1)</b> gives the place of the biggest number in column k from row k down. It counts from row k as 1, so add k &minus; 1.`,
        `<b>&pi;</b> = <code>4*atan(1d0)</code>, <b>e<sup>&minus;1</sup></b> = <code>exp(-1d0)</code>, <b>ln 2</b> = <code>log(2d0)</code>.`,
      ],
      bn: [
        `<b>দুইটা row swap</b> করতে helper লাগে: row = a(k,:), a(k,:) = a(p,:), a(p,:) = row।`,
        `<b>maxloc(abs(a(k:4,k)), 1)</b> column k-তে row k থেকে নিচে সবচেয়ে বড় সংখ্যার জায়গা দেয়। Row k-কে 1 ধরে গোনে, তাই k &minus; 1 যোগ করি।`,
        `<b>&pi;</b> = <code>4*atan(1d0)</code>, <b>e<sup>&minus;1</sup></b> = <code>exp(-1d0)</code>, <b>ln 2</b> = <code>log(2d0)</code>।`,
      ],
    },
    en: [
      `<code>read(10,*) (a(i,1:4), i = 1, 4)</code> reads the coefficients. <code>a(:,5) = (/ ... /)</code> fills the right side.`,
      `<code>p = maxloc(abs(a(k:4,k)), 1) + k - 1</code> is the row of the biggest pivot. The next three lines swap rows k and p.`,
      `If p = k, the swap changes nothing. That is why step 3 prints "interchange rows 3 3": no real interchange.`,
      `<code>m = a(i,k)/a(k,k)</code> is saved so it can be printed; then the elimination line from Q1.`,
      `<code>write(20,'(5f12.6)') (a(i,:), i = 1, 4)</code> prints the whole matrix, one row per line.`,
      `The back substitution loop is the same as in Q1, with 4 in place of 3.`,
    ],
    bn: [
      `<code>read(10,*) (a(i,1:4), i = 1, 4)</code> coefficient পড়ে। <code>a(:,5) = (/ ... /)</code> ডান পাশ ভরে।`,
      `<code>p = maxloc(abs(a(k:4,k)), 1) + k - 1</code> হলো সবচেয়ে বড় pivot-এর row। পরের তিন লাইন row k আর p swap করে।`,
      `p = k হলে swap-এ কিছু বদলায় না। তাই step 3-এ "interchange rows 3 3" আসে: আসলে কোনো interchange নেই।`,
      `<code>m = a(i,k)/a(k,k)</code> আলাদা রাখি যাতে print করা যায়; তারপর Q1-এর elimination লাইন।`,
      `<code>write(20,'(5f12.6)') (a(i,:), i = 1, 4)</code> পুরো matrix print করে, প্রতি লাইনে এক row।`,
      `Back substitution-এর loop Q1-এর মতোই, শুধু 3-এর জায়গায় 4।`,
    ],
  },
  a7q3: {
    logic: [
      `Start with all T = 0 and improve again and again.`,
      `For each equation ask: <b>how much is missing?</b> missing = right side &minus; (left side with the present values).`,
      `Fix it with that equation's own unknown: <b>new T(i) = old T(i) + missing / a(i,i)</b>.`,
      `This is the same as the textbook formula T1 = (6 + T2 &minus; 2T3)/10, only written in one form for every row.`,
      `<b>Jacobi:</b> all new values use only the <b>old</b> values, so keep the old ones in <code>y</code>.`,
      `<b>Error</b> = biggest change = max |new &minus; old| (the l<sub>&infin;</sub> norm). Stop when it is below 10<sup>&minus;3</sup>. Here: 10 iterations, T = (1, 2, &minus;1, 1).`,
    ],
    basics: {
      en: [
        `<b>Iteration:</b> guess, improve, improve again, until the answer stops changing.`,
        `<b>sum(a(i,1:4)*y)</b> is the left side of equation i: a(i,1)*y(1) + a(i,2)*y(2) + ...`,
        `<b>maxval(abs(x - y))</b> is the biggest change: the l<sub>&infin;</sub> norm.`,
        `<b>Diagonally dominant:</b> the diagonal number is bigger than the rest of its row added up. Then the method always works.`,
        `<b>Small check:</b> first step, T1 = 0 + (6 &minus; 0)/10 = 0.6. See row 1 of the output.`,
      ],
      bn: [
        `<b>Iteration:</b> অনুমান করো, উন্নত করো, আবার করো, যতক্ষণ না উত্তর আর বদলায়।`,
        `<b>sum(a(i,1:4)*y)</b> হলো equation i-এর বাম পাশ: a(i,1)*y(1) + a(i,2)*y(2) + ...`,
        `<b>maxval(abs(x - y))</b> হলো সবচেয়ে বড় পরিবর্তন: l<sub>&infin;</sub> norm।`,
        `<b>Diagonally dominant:</b> diagonal-এর সংখ্যা row-এর বাকি সবার যোগফলের চেয়ে বড়। তখন method সবসময় কাজ করে।`,
        `<b>ছোট যাচাই:</b> প্রথম ধাপে T1 = 0 + (6 &minus; 0)/10 = 0.6। Output-এর প্রথম row দেখো।`,
      ],
    },
    en: [
      `Input file: the 4 rows, with 0 for a missing term.`,
      `<code>x = 0</code> is the start. <code>do k = 1, 100</code> counts the iterations; <code>exit</code> stops it early.`,
      `<code>y = x</code> keeps the old values.`,
      `<code>x(i) = y(i) + (a(i,5) - sum(a(i,1:4)*y))/a(i,i)</code>: old value + missing/diagonal. Only <code>y</code> on the right: that is Jacobi.`,
      `<code>err = maxval(abs(x - y))</code>, write one row of the table, and <code>exit</code> when the error is below 1d-3.`,
      `<b>Learn this program once.</b> Q4 and Q6 are the same with one line changed.`,
    ],
    bn: [
      `Input file: ৪টা row, যে term নেই সেখানে 0।`,
      `<code>x = 0</code> দিয়ে শুরু। <code>do k = 1, 100</code> iteration গোনে; <code>exit</code> আগেই থামায়।`,
      `<code>y = x</code> পুরোনো মান রেখে দেয়।`,
      `<code>x(i) = y(i) + (a(i,5) - sum(a(i,1:4)*y))/a(i,i)</code>: পুরোনো মান + ঘাটতি/diagonal। ডান পাশে শুধু <code>y</code>: এটাই Jacobi।`,
      `<code>err = maxval(abs(x - y))</code>, table-এর এক row লেখো, error 1d-3-এর নিচে নামলে <code>exit</code>।`,
      `<b>এই program একবার শেখো।</b> Q4 আর Q6 একই, শুধু একটা লাইন বদলায়।`,
    ],
  },
  a7q4: {
    logic: [
      `First <b>rearrange</b>: put each equation in the row of its biggest coefficient (16x1 in row 1, 18x2 in row 2, and so on). Now it is diagonally dominant.`,
      `<b>Gauss-Seidel</b> is Jacobi with one change: a new value is used <b>at once</b>. When x2 is computed, the new x1 is already used.`,
      `So it usually needs fewer steps (here 4).`,
      `Stop when max |new &minus; old| is below 10<sup>&minus;3</sup>.`,
      `<b>Sheet note:</b> the 4th equation is printed as x2 + 15x3 &minus; x5 = 18. Then no equation has a big x4 term and the system cannot be made diagonally dominant. It is taken as 15x4. Ask your teacher.`,
    ],
    basics: {
      en: [
        `<b>Jacobi or Gauss-Seidel?</b> Jacobi: <code>y</code> on the right side (old). Gauss-Seidel: <code>x</code> on the right side (newest).`,
        `<b>maxloc(abs(row(1:6)), 1)</b> gives the position of the biggest coefficient. That is the row number where the equation belongs.`,
      ],
      bn: [
        `<b>Jacobi নাকি Gauss-Seidel?</b> Jacobi: ডান পাশে <code>y</code> (পুরোনো)। Gauss-Seidel: ডান পাশে <code>x</code> (সবচেয়ে নতুন)।`,
        `<b>maxloc(abs(row(1:6)), 1)</b> সবচেয়ে বড় coefficient-এর জায়গা দেয়। Equation-টা সেই নম্বর row-তেই বসবে।`,
      ],
    },
    en: [
      `Input file: the 6 equations in the sheet's order (with 15x4 in the 4th).`,
      `Read one equation into <code>row</code>, find <code>k</code> with <code>maxloc</code>, and store it: <code>a(k,:) = row</code>. That is the whole rearrangement.`,
      `<code>x(i) = x(i) + (a(i,7) - sum(a(i,1:6)*x))/a(i,i)</code>: the Q3 line with <code>x</code> in place of <code>y</code>.`,
      `<code>y = x</code> is still needed, but only to measure the error.`,
    ],
    bn: [
      `Input file: sheet-এর ক্রমে ৬টা equation (৪ নম্বরে 15x4)।`,
      `একটা equation <code>row</code>-এ পড়ো, <code>maxloc</code> দিয়ে <code>k</code> বের করো, তারপর <code>a(k,:) = row</code>। পুরো rearrangement এটুকুই।`,
      `<code>x(i) = x(i) + (a(i,7) - sum(a(i,1:6)*x))/a(i,i)</code>: Q3-এর লাইন, শুধু <code>y</code>-এর জায়গায় <code>x</code>।`,
      `<code>y = x</code> এখনও লাগে, তবে শুধু error মাপার জন্য।`,
    ],
  },
  a7q5: {
    logic: [
      `Write A = L U. <b>L</b> has 1s on the diagonal and zeros above. <b>U</b> has zeros below the diagonal.`,
      `<b>U</b> is simply what is left after the elimination of Q1. <b>L</b> stores the multipliers used on the way.`,
      `Then AX = B becomes L(UX) = B. Call UX = Y.`,
      `Solve <b>LY = B</b> from the top down, then <b>UX = Y</b> from the bottom up.`,
      `Answer: X = (1.914729, 0.519380, &minus;0.069767).`,
    ],
    basics: {
      en: [
        `<b>Multiplier:</b> to clear a(2,1) = 3 with pivot 4, subtract 3/4 = 0.75 times row 1. So l(2,1) = 0.75.`,
        `<b>Forward substitution:</b> like back substitution, but starting from row 1. No division, since the diagonal of L is 1.`,
        `<b>Check:</b> multiply L and U by hand; you must get A back.`,
      ],
      bn: [
        `<b>Multiplier:</b> pivot 4 দিয়ে a(2,1) = 3 শূন্য করতে row 1-এর 3/4 = 0.75 গুণ বিয়োগ করি। তাই l(2,1) = 0.75।`,
        `<b>Forward substitution:</b> back substitution-এর মতোই, তবে row 1 থেকে শুরু। ভাগ লাগে না, কারণ L-এর diagonal 1।`,
        `<b>যাচাই:</b> হাতে L আর U গুণ করো; A ফিরে আসতে হবে।`,
      ],
    },
    en: [
      `Input file: each line is a row of A and then its entry of B. A is read straight into <code>u</code>, because elimination turns it into U.`,
      `<code>l(i,k) = u(i,k)/u(k,k)</code> saves the multiplier, then the elimination line from Q1.`,
      `<code>y = 0</code>, then <code>y(i) = b(i) - sum(l(i,:)*y)</code> for i = 1, 2, 3.`,
      `<code>x = 0</code>, then <code>x(i) = (y(i) - sum(u(i,:)*x))/u(i,i)</code> for i = 3, 2, 1.`,
    ],
    bn: [
      `Input file: প্রতি লাইনে A-এর এক row, তারপর B-এর মান। A সরাসরি <code>u</code>-তে পড়ি, কারণ elimination সেটাকে U বানায়।`,
      `<code>l(i,k) = u(i,k)/u(k,k)</code> multiplier জমা রাখে, তারপর Q1-এর elimination লাইন।`,
      `<code>y = 0</code>, তারপর i = 1, 2, 3: <code>y(i) = b(i) - sum(l(i,:)*y)</code>।`,
      `<code>x = 0</code>, তারপর i = 3, 2, 1: <code>x(i) = (y(i) - sum(u(i,:)*x))/u(i,i)</code>।`,
    ],
  },
  a7q6: {
    logic: [
      `<b>SOR</b> is Gauss-Seidel with a stronger push: multiply the correction by &omega;.`,
      `Gauss-Seidel: new = old + missing / diagonal. SOR: new = old + <b>&omega;</b> &times; missing / diagonal.`,
      `This is the same as the textbook form (1 &minus; &omega;) &times; old + &omega; &times; Gauss-Seidel value.`,
      `&omega; = 1 is plain Gauss-Seidel. &omega; &gt; 1 is meant to speed it up, but not always: here &omega; = 1.2 needs 6 iterations.`,
      `<b>Sheet note:</b> this question has no number on the sheet; it is taken as Question 6.`,
    ],
    basics: {
      en: [
        `<b>&omega; (omega):</b> how strongly to correct. It must be between 0 and 2; above 1 is "over-relaxation".`,
        `<b>Memory trick:</b> Q3 uses y, Q4 uses x, Q6 uses w and x.`,
      ],
      bn: [
        `<b>&omega; (omega):</b> কতটা জোরে ঠিক করবে। 0 থেকে 2-এর মধ্যে হতে হবে; 1-এর বেশি মানে "over-relaxation"।`,
        `<b>মনে রাখার উপায়:</b> Q3-এ y, Q4-এ x, Q6-এ w আর x।`,
      ],
    },
    en: [
      `Input file: &omega; on the first line, then the 6 rows.`,
      `<code>x(i) = x(i) + w*(a(i,7) - sum(a(i,1:6)*x))/a(i,i)</code>: the Q4 line with <code>w*</code> added. Everything else is Q4 without the rearranging.`,
    ],
    bn: [
      `Input file: প্রথম লাইনে &omega;, তারপর ৬টা row।`,
      `<code>x(i) = x(i) + w*(a(i,7) - sum(a(i,1:6)*x))/a(i,i)</code>: Q4-এর লাইন, শুধু <code>w*</code> যোগ হয়েছে। বাকি সব Q4, rearrange ছাড়া।`,
    ],
  },
});
