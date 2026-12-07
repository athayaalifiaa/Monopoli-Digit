/* Monopoli Digit — generator soal & pembahasan (3 zona × 3 level) */
(function () {
  const MD = (window.MD = window.MD || {});

  const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const sup = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const pow = (b, e) => `${b}<sup>${e}</sup>`;
  const sub = (v, b) => `<span class="num">${v}<sub>${b}</sub></span>`;
  const bn = (n, b) => n.toString(b).toUpperCase();
  const digitVal = (ch) => parseInt(ch, 16);
  const strip = (h) => h.replace(/<[^>]+>/g, '');
  const baseName = { 2: 'biner', 8: 'oktal', 16: 'heksadesimal' };

  /* ----- opsi pengecoh ----- */
  function numericOptions(correct) {
    const cand = [1, -1, 2, -2, 4, -4, 8, -8, 10, -10, 16, -16]
      .map((d) => correct + d)
      .filter((v) => v > 0 && v !== correct);
    const near = shuffle(cand).slice(0, 3);
    const all = [correct, ...near].sort((a, b) => a - b);
    return { options: all.map(String), answer: all.indexOf(correct) };
  }
  function stringOptions(correct, base) {
    const alphabet = '0123456789ABCDEF'.slice(0, base);
    const set = new Set([correct]);
    const tries = [];
    // pecahan kesalahan umum: terbalik, tukar digit, ubah satu digit
    tries.push(correct.split('').reverse().join(''));
    let guard = 0;
    while (set.size < 4 && guard++ < 80) {
      let s = tries.length ? tries.shift() : correct;
      if (s === correct || set.has(s) || s.length !== correct.length) {
        const arr = correct.split('');
        const i = rnd(0, arr.length - 1);
        if (Math.random() < 0.5 && arr.length > 1) {
          const j = Math.min(arr.length - 1, i + 1);
          [arr[i], arr[j]] = [arr[j], arr[i]];
        } else {
          let nv = pick(alphabet.split(''));
          if (i === 0 && nv === '0') nv = '1';
          arr[i] = nv;
        }
        s = arr.join('');
      }
      if (s !== correct && !/^0/.test(s)) set.add(s);
    }
    while (set.size < 4) set.add(correct + pick(alphabet.split('')));
    const all = shuffle([...set]);
    return { options: all, answer: all.indexOf(correct) };
  }

  /* ----- pembahasan ----- */
  function expandToDecimal(str, base) {
    const n = str.length;
    const digits = str.split('');
    const terms = digits.map((d, i) => `(${d} × ${pow(base, n - 1 - i)})`).join(' + ');
    const vals = digits.map((d, i) => digitVal(d) * Math.pow(base, n - 1 - i));
    const lines = [];
    if (base === 16 && /[A-F]/.test(str)) {
      lines.push('Ingat: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.');
    }
    lines.push(`${terms}`);
    if (base === 16) {
      lines.push(digits.map((d, i) => `(${digitVal(d)} × ${Math.pow(16, n - 1 - i)})`).join(' + '));
    }
    lines.push(`= ${vals.join(' + ')} = <strong>${vals.reduce((a, b) => a + b, 0)}</strong>`);
    return lines;
  }
  function divideSteps(n, base) {
    const lines = [];
    let x = n;
    const rem = [];
    while (x > 0) {
      const q = Math.floor(x / base);
      const r = x % base;
      rem.push(r);
      lines.push(`${x} ÷ ${base} = ${q} sisa <strong>${r.toString(16).toUpperCase()}</strong>${base === 16 && r > 9 ? ` (${r} = ${r.toString(16).toUpperCase()})` : ''}`);
      x = q;
    }
    lines.push(`Baca sisa dari bawah ke atas: <strong>${bn(n, base)}</strong>`);
    return lines;
  }
  const group = (str, size) => {
    const pad = (size - (str.length % size)) % size;
    const s = '0'.repeat(pad) + str;
    return s.match(new RegExp(`.{${size}}`, 'g'));
  };

  /* ----- pembuat soal per zona & level ----- */
  const makers = {
    biner: {
      1() {
        const v = rnd(5, 15);
        const b = bn(v, 2);
        const o = numericOptions(v);
        return { prompt: `Berapakah bentuk desimal dari bilangan biner ${sub(b, 2)}?`, ...o, steps: expandToDecimal(b, 2), tag: 'biner→desimal' };
      },
      2() {
        if (Math.random() < 0.5) {
          const v = rnd(12, 40);
          const b = bn(v, 2);
          const o = stringOptions(b, 2);
          return { prompt: `Ubahlah bilangan desimal ${v} ke bentuk biner.`, options: o.options.map((x) => sub(x, 2)), answer: o.answer, steps: divideSteps(v, 2), tag: 'desimal→biner' };
        }
        const v = rnd(20, 63);
        const b = bn(v, 2);
        const o = numericOptions(v);
        return { prompt: `Berapakah bentuk desimal dari bilangan biner ${sub(b, 2)}?`, ...o, steps: expandToDecimal(b, 2), tag: 'biner→desimal' };
      },
      3() {
        if (Math.random() < 0.5) {
          const x = rnd(3, 12), y = rnd(3, 15);
          const bx = bn(x, 2), by = bn(y, 2), s = x + y;
          const bs = bn(s, 2);
          const o = stringOptions(bs, 2);
          return {
            prompt: `Hitunglah ${sub(bx, 2)} + ${sub(by, 2)}. Hasilnya dalam bilangan biner adalah…`,
            options: o.options.map((z) => sub(z, 2)), answer: o.answer,
            steps: [`Ubah ke desimal: ${sub(bx, 2)} = ${x} dan ${sub(by, 2)} = ${y}`, `Jumlahkan: ${x} + ${y} = ${s}`, ...divideSteps(s, 2)],
            tag: 'penjumlahan biner'
          };
        }
        const v = rnd(70, 250);
        const b = bn(v, 2);
        const o = numericOptions(v);
        return { prompt: `Berapakah bentuk desimal dari bilangan biner ${sub(b, 2)}?`, ...o, steps: expandToDecimal(b, 2), tag: 'biner 8-bit→desimal' };
      }
    },
    oktal: {
      1() {
        const a = rnd(1, 7), b = rnd(0, 7);
        const s = `${a}${b}`;
        const v = a * 8 + b;
        const o = numericOptions(v);
        return { prompt: `Berapakah bentuk desimal dari bilangan oktal ${sub(s, 8)}?`, ...o, steps: expandToDecimal(s, 8), tag: 'oktal→desimal' };
      },
      2() {
        if (Math.random() < 0.6) {
          const v = rnd(9, 63);
          const s = bn(v, 8);
          const o = stringOptions(s, 8);
          return { prompt: `Ubahlah bilangan desimal ${v} ke bentuk oktal.`, options: o.options.map((x) => sub(x, 8)), answer: o.answer, steps: divideSteps(v, 8), tag: 'desimal→oktal' };
        }
        const a = rnd(1, 7), b = rnd(0, 7), c = rnd(0, 7);
        const s = `${a}${b}${c}`;
        const v = a * 64 + b * 8 + c;
        const o = numericOptions(v);
        return { prompt: `Berapakah bentuk desimal dari bilangan oktal ${sub(s, 8)}?`, ...o, steps: expandToDecimal(s, 8), tag: 'oktal→desimal' };
      },
      3() {
        if (Math.random() < 0.5) {
          const v = rnd(16, 63);
          const b = bn(v, 2);
          const g = group(b, 3);
          const o8 = g.map((x) => parseInt(x, 2)).join('');
          const o = stringOptions(o8, 8);
          return {
            prompt: `Ubahlah bilangan biner ${sub(b, 2)} ke bentuk oktal.`,
            options: o.options.map((x) => sub(x, 8)), answer: o.answer,
            steps: [`Kelompokkan biner per 3 digit dari kanan: ${g.join(' ')}`, g.map((x) => `${x} = ${parseInt(x, 2)}`).join(', '), `Gabungkan: <strong>${o8}</strong>`],
            tag: 'biner→oktal'
          };
        }
        const a = rnd(1, 7), b = rnd(0, 7);
        const s = `${a}${b}`;
        const bin = s.split('').map((d) => bn(parseInt(d, 8), 2).padStart(3, '0')).join('');
        const clean = bin.replace(/^0+/, '');
        const o = stringOptions(clean, 2);
        return {
          prompt: `Ubahlah bilangan oktal ${sub(s, 8)} ke bentuk biner.`,
          options: o.options.map((x) => sub(x, 2)), answer: o.answer,
          steps: [s.split('').map((d) => `${d} = ${bn(parseInt(d, 8), 2).padStart(3, '0')}`).join(', '), `Gabungkan: ${bin}`, `Hapus nol di depan: <strong>${clean}</strong>`],
          tag: 'oktal→biner'
        };
      }
    },
    heksa: {
      1() {
        const hexDigits = '123456789ABCDEF';
        const a = pick(hexDigits.split('')), b = pick('0123456789ABCDEF'.split(''));
        const s = /[A-F]/.test(a + b) ? a + b : a + pick('ABCDEF'.split(''));
        const v = parseInt(s, 16);
        const o = numericOptions(v);
        return { prompt: `Berapakah bentuk desimal dari bilangan heksadesimal ${sub(s, 16)}?`, ...o, steps: expandToDecimal(s, 16), tag: 'heksa→desimal' };
      },
      2() {
        const v = rnd(20, 255);
        const s = bn(v, 16);
        const o = stringOptions(s, 16);
        return { prompt: `Ubahlah bilangan desimal ${v} ke bentuk heksadesimal.`, options: o.options.map((x) => sub(x, 16)), answer: o.answer, steps: divideSteps(v, 16), tag: 'desimal→heksa' };
      },
      3() {
        if (Math.random() < 0.55) {
          const v = rnd(32, 255);
          const b = bn(v, 2).padStart(8, '0');
          const g = group(b, 4);
          const h = g.map((x) => parseInt(x, 2).toString(16).toUpperCase()).join('');
          const o = stringOptions(h, 16);
          return {
            prompt: `Ubahlah bilangan biner ${sub(b, 2)} ke bentuk heksadesimal.`,
            options: o.options.map((x) => sub(x, 16)), answer: o.answer,
            steps: [`Kelompokkan biner per 4 digit: ${g.join(' ')}`, g.map((x) => `${x} = ${parseInt(x, 2)}${parseInt(x, 2) > 9 ? ' = ' + parseInt(x, 2).toString(16).toUpperCase() : ''}`).join(', '), `Gabungkan: <strong>${h}</strong>`],
            tag: 'biner→heksa'
          };
        }
        const s = pick('123456789ABCDEF'.split('')) + pick('0123456789ABCDEF'.split(''));
        const bin = s.split('').map((d) => parseInt(d, 16).toString(2).padStart(4, '0')).join('');
        const clean = bin.replace(/^0+/, '');
        const o = stringOptions(clean, 2);
        return {
          prompt: `Ubahlah bilangan heksadesimal ${sub(s, 16)} ke bentuk biner.`,
          options: o.options.map((x) => sub(x, 2)), answer: o.answer,
          steps: [s.split('').map((d) => `${d} = ${parseInt(d, 16)} = ${parseInt(d, 16).toString(2).padStart(4, '0')}`).join(', '), `Gabungkan: ${bin}`, `Hapus nol di depan: <strong>${clean}</strong>`],
          tag: 'heksa→biner'
        };
      }
    }
  };

  const seen = new Set();
  function generate({ zone, level }) {
    let q = null;
    for (let i = 0; i < 25; i++) {
      q = makers[zone][level]();
      if (!seen.has(strip(q.prompt))) break;
    }
    seen.add(strip(q.prompt));
    const answerHtml = q.options[q.answer];
    return {
      zone, level,
      key: strip(q.prompt),
      prompt: q.prompt,
      options: q.options,
      answer: q.answer,
      answerHtml,
      steps: q.steps,
      tag: q.tag
    };
  }
  const resetSeen = () => seen.clear();

  MD.questions = { generate, resetSeen, strip, shuffle, pick, rnd };
})();
