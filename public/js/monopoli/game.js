/* Monopoli Digit — logika permainan (tanpa DOM) */
(function () {
  const MD = (window.MD = window.MD || {});
  const CFG = window.MD_CONFIG;
  const Q = MD.questions;

  /* ---------- util ---------- */
  const rp = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* abaikan */ } }
  };

  /* ---------- pengaturan ---------- */
  const defaultSettings = { music: 35, sfx: 70, level: 'mix', timer: 60, auto: true, bigFont: false, contrast: false };
  const settings = Object.assign({}, defaultSettings, store.get('md_settings', {}));
  const saveSettings = () => store.set('md_settings', settings);
  const resetSettings = () => { Object.assign(settings, defaultSettings); saveSettings(); };

  /* ---------- papan ---------- */
  const tiles = CFG.board.map((t, i) => {
    const tile = Object.assign({ index: i }, t);
    if (t.t === 'city') Object.assign(tile, CFG.cities[t.k], { key: t.k });
    return tile;
  });
  // posisi grid 8 kolom × 7 baris untuk 26 petak
  const COLS = 8, ROWS = 7;
  const gridPos = (i) => {
    if (i <= 7) return { r: ROWS - 1, c: COLS - 1 - i };               // bawah, kanan→kiri
    if (i <= 12) return { r: ROWS - 1 - (i - 7), c: 0 };                // kiri, bawah→atas
    if (i === 13) return { r: 0, c: 0 };
    if (i <= 19) return { r: 0, c: i - 13 };                            // atas, kiri→kanan
    if (i === 20) return { r: 0, c: COLS - 1 };
    return { r: i - 20, c: COLS - 1 };                                  // kanan, atas→bawah
  };
  tiles.forEach((t) => { t.grid = gridPos(t.index); });

  /* ---------- kartu ---------- */
  const takdirCards = () => {
    const g = CFG.economy.takdir_gain;
    const pickG = () => Q.pick(g);
    return [
      { title: 'Juara Cerdas Cermat', text: 'Timmu menang lomba cerdas cermat tingkat kota.', money: pickG() },
      { title: 'Pasar Tradisional Ramai', text: 'Dagangan timmu laris di pasar pagi.', money: pickG() },
      { title: 'Panen Raya', text: 'Hasil panen melimpah dan dijual dengan harga baik.', money: pickG() },
      { title: 'Wisatawan Berdatangan', text: 'Libur panjang membuat kotamu ramai pengunjung.', money: pickG() },
      { title: 'Kereta Cepat', text: 'Kamu naik kereta cepat dan maju 3 petak.', move: 3 }
    ];
  };
  const musibahEvents = [
    ['Banjir Bandang', 'Hujan deras membuat sungai meluap.'],
    ['Gempa Bumi', 'Tanah bergetar dan jalan rusak.'],
    ['Kabut Asap', 'Kabut asap menutup jalan raya.'],
    ['Tanah Longsor', 'Longsor menutup jalur menuju kota.'],
    ['Listrik Padam', 'Seluruh kota gelap gulita.']
  ];

  /* ---------- game ---------- */
  let G = null;
  const blankZone = () => ({ biner: { c: 0, w: 0 }, oktal: { c: 0, w: 0 }, heksa: { c: 0, w: 0 } });

  function newGame(setup) {
    Q.resetSeen();
    const teams = setup.teams.slice(0, setup.count).map((t, i) => ({
      id: i, name: t.name || `Tim ${i + 1}`, mascot: t.mascot, color: t.color,
      money: CFG.economy.start_money, points: 0, pos: 0, props: [], jailed: false,
      stats: { correct: 0, wrong: 0, zone: blankZone(), fast: 0, streak: 0, bestStreak: 0, turns: 0 },
      badges: []
    }));
    G = {
      teams, turn: 0, round: 1, mode: setup.mode, duration: setup.duration,
      totalRounds: CFG.durations.rounds,
      remaining: CFG.durations.minutes * 60,
      owners: {}, missed: {}, ended: false, date: new Date().toISOString(),
      className: setup.className || ''
    };
    return G;
  }
  const game = () => G;
  const current = () => G.teams[G.turn];
  const tileOf = (i) => tiles[i];

  const rollDice = () => [Q.rnd(1, 6), Q.rnd(1, 6)];

  function advance(team, steps) {
    const path = [];
    let passedStart = false;
    for (let s = 0; s < steps; s++) {
      team.pos = (team.pos + 1) % tiles.length;
      path.push(team.pos);
      if (team.pos === 0) passedStart = true;
    }
    if (passedStart) team.money += CFG.economy.pass_start;
    return { path, passedStart };
  }
  const rentOf = (city) => Math.round((city.price * CFG.economy.rent_percent) / 100);

  function pickLevel() {
    if (settings.level === 'mix') return Q.pick([1, 1, 2, 2, 3]);
    return Number(settings.level);
  }
  function makeQuestion(zone, level) {
    const z = zone || Q.pick(['biner', 'oktal', 'heksa']);
    return Q.generate({ zone: z, level: level || pickLevel() });
  }

  function answer(team, q, idx, elapsed, opts) {
    opts = opts || {};
    const ok = idx !== null && idx === q.answer;
    const s = team.stats;
    let gained = 0;
    const newBadges = [];
    if (ok) {
      gained = CFG.points[q.level] * (opts.multiplier || 1);
      team.points += gained;
      s.correct++; s.streak++; s.bestStreak = Math.max(s.bestStreak, s.streak);
      s.zone[q.zone].c++;
      if (elapsed <= 10) s.fast++;
    } else {
      s.wrong++; s.streak = 0; s.zone[q.zone].w++;
    }
    const m = G.missed[q.tag] || (G.missed[q.tag] = { tag: q.tag, zone: q.zone, wrong: 0, total: 0, example: q.key });
    m.total++;
    if (!ok) { m.wrong++; m.example = q.key; }
    const check = (id, cond) => { if (cond && !team.badges.includes(id)) { team.badges.push(id); newBadges.push(id); } };
    check('biner-pemula', s.zone.biner.c >= 3);
    check('penakluk-oktal', s.zone.oktal.c >= 3);
    check('raja-heksa', s.zone.heksa.c >= 3);
    check('bebas-cepat', s.fast >= 3);
    check('tim-kompak', s.bestStreak >= 4);
    return { ok, gained, newBadges };
  }

  function buy(team, cityKey) {
    const c = CFG.cities[cityKey];
    if (team.money < c.price) return false;
    team.money -= c.price;
    team.props.push(cityKey);
    G.owners[cityKey] = team.id;
    return true;
  }
  function payRent(payer, ownerIdx, city) {
    const due = rentOf(city);
    const paid = Math.min(due, Math.max(payer.money, 0));
    payer.money -= paid;
    G.teams[ownerIdx].money += paid;
    return { due, paid };
  }

  function nextTurn() {
    const wasLast = G.turn === G.teams.length - 1;
    G.turn = (G.turn + 1) % G.teams.length;
    if (wasLast) G.round++;
    // selesai?
    if (G.duration === 'rounds' && G.round > G.totalRounds) G.ended = true;
    if (G.duration === 'minutes' && G.remaining <= 0) G.ended = true;
    return G.ended;
  }

  function ranking(teams) {
    return teams.slice().sort((a, b) =>
      b.points - a.points || b.stats.correct - a.stats.correct || b.money - a.money
    );
  }

  /* ---------- riwayat (untuk papan peringkat kelas & guru) ---------- */
  function saveHistory() {
    const hist = store.get('md_history', []);
    hist.unshift({
      date: G.date, className: G.className,
      teams: G.teams.map((t) => ({
        name: t.name, mascot: t.mascot, color: t.color, points: t.points, money: t.money,
        correct: t.stats.correct, wrong: t.stats.wrong, props: t.props.length, badges: t.badges, zone: t.stats.zone
      })),
      missed: Object.values(G.missed)
    });
    store.set('md_history', hist.slice(0, 40));
  }
  const history = () => store.get('md_history', []);
  const clearHistory = () => store.set('md_history', []);

  MD.fmt = { rp };
  MD.store = store;
  MD.game = {
    cfg: CFG, settings, saveSettings, resetSettings, tiles, COLS, ROWS,
    newGame, game, current, tileOf, rollDice, advance, rentOf, makeQuestion, answer,
    buy, payRent, nextTurn, ranking, saveHistory, history, clearHistory,
    takdirCards, musibahEvents, pickLevel
  };
})();
