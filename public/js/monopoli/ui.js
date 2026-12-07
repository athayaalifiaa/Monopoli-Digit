/* Monopoli Digit — antarmuka & alur permainan */
(function () {
  const MD = window.MD;
  const A = MD.art;
  const GM = MD.game;
  const CFG = GM.cfg;
  const S = GM.settings;
  const rp = MD.fmt.rp;
  const ZONE = CFG.zones;
  const MASCOT = CFG.mascots;
  const COLORS = CFG.team_colors;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const app = $('#app');
  const modalRoot = $('#modal-root');
  const toastRoot = $('#toast-root');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const rpShort = (n) => 'Rp' + (n >= 1000000 ? n / 1000000 + 'jt' : n / 1000 + 'rb');
  const I = A.icons;

  /* ---------- state UI ---------- */
  let screen = 'home';
  let tickId = null;
  let busy = false;
  let paused = 0;
  let lastDice = [null, null];
  let logLines = [];
  let lbTab = 'now';

  const setup = {
    count: 2, mode: 'device', duration: 'minutes', className: '',
    teams: Object.keys(MASCOT).map((m, i) => ({ name: 'Tim ' + MASCOT[m], mascot: m, color: COLORS[i] }))
  };

  /* ---------- tampilan ---------- */
  function applyDisplay() {
    document.body.classList.toggle('big-font', !!S.bigFont);
    document.body.classList.toggle('contrast', !!S.contrast);
    MD.audio.setVolumes(S.music, S.sfx);
  }
  applyDisplay();

  /* ---------- toast & modal ---------- */
  function toast(msg, kind) {
    const el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.textContent = msg;
    toastRoot.appendChild(el);
    setTimeout(() => el.classList.add('out'), 2400);
    setTimeout(() => el.remove(), 2800);
  }
  function openModal(html, opts) {
    opts = opts || {};
    const ov = document.createElement('div');
    ov.className = 'overlay';
    ov.innerHTML = `<div class="modal ${opts.cls || ''}" role="dialog" aria-modal="true" aria-label="${esc(opts.label || 'Dialog')}">${html}</div>`;
    modalRoot.appendChild(ov);
    const first = $('[data-autofocus]', ov) || $('button:not([disabled])', ov);
    if (first) first.focus();
    const close = () => { ov.classList.add('closing'); setTimeout(() => ov.remove(), 160); };
    if (opts.dismiss) {
      ov.addEventListener('mousedown', (e) => { if (e.target === ov) close(); });
    }
    return { ov, el: ov.firstElementChild, close };
  }
  function btn(b) {
    return `<button class="btn btn-${b.kind || 'primary'}" data-v="${b.value}" ${b.disabled ? 'disabled' : ''} ${b.focus ? 'data-autofocus' : ''}>${b.label}</button>`;
  }
  function choice(html, buttons, opts) {
    return new Promise((resolve) => {
      const m = openModal(`${html}<div class="modal-actions">${buttons.map(btn).join('')}</div>`, opts);
      $$('[data-v]', m.el).forEach((b) => b.addEventListener('click', () => { m.close(); resolve(b.dataset.v); }));
    });
  }

  /* ---------- layout umum ---------- */
  function header(opts) {
    opts = opts || {};
    return `<header class="topbar">
      <a class="brand" href="#" data-go="home" aria-label="Ke beranda">${A.logo('md')}</a>
      <div class="topbar-mid">${opts.mid || ''}</div>
      <div class="topbar-right">
        ${opts.extra || ''}
        <button class="icon-btn" data-action="settings" aria-label="Pengaturan" title="Pengaturan">${I.gear(22)}</button>
        <button class="icon-btn" data-go="howto" aria-label="Bantuan" title="Cara bermain">${I.help(22)}</button>
      </div>
    </header>`;
  }
  const ornaments = () => `<div class="orn orn-tl">${A.batikCorner('#244C3B', 0.22, 260)}</div><div class="orn orn-br">${A.batikCorner('#244C3B', 0.18, 220)}</div><div class="orn orn-leaf">${A.leaves('#A6B88B', 230)}</div>`;

  function go(name, params) {
    if (tickId) { clearInterval(tickId); tickId = null; }
    if (name !== 'game') MD.audio.stopMusic();
    screen = name;
    toastRoot.innerHTML = '';
    window.scrollTo(0, 0);
    const r = screens[name];
    app.className = 'screen screen-' + name;
    app.innerHTML = r.render(params || {});
    r.bind && r.bind(params || {});
  }
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); go(g.dataset.go); return; }
    const a = e.target.closest('[data-action]');
    if (a && actions[a.dataset.action]) { e.preventDefault(); actions[a.dataset.action](a); return; }
    if (e.target.closest('button')) MD.audio.sfx('click');
  });

  const actions = {
    settings: () => openSettings(),
    about: () => openAbout()
  };

  /* =====================================================================
     SCREEN 01 — LANDING PAGE
     ===================================================================== */
  function heroArt() {
    const cells = GM.tiles.map((t) => {
      const col = t.t === 'city' ? ZONE[t.zone].color : t.t === 'takdir' ? '#E9B94F' : t.t === 'musibah' ? '#E46B57' : '#A6B88B';
      return `<i style="grid-row:${t.grid.r + 1};grid-column:${t.grid.c + 1};background:${col}"></i>`;
    }).join('');
    return `<div class="hero-art" aria-hidden="true">
      <div class="mini-board">${cells}<div class="mini-center"><span>${A.dieSvg(5, 44)}</span><b>Digit</b></div></div>
      <div class="hero-dice"><span class="d1">${A.dieSvg(3, 74)}</span><span class="d2">${A.dieSvg(6, 74)}</span></div>
      <div class="hero-card"><small>Kartu Soal</small><strong>1010<sub>2</sub> = …<sub>10</sub></strong></div>
      <div class="hero-masc"><span style="--tc:${COLORS[0]}">${A.mascotSvg('komodo', 74)}</span><span style="--tc:${COLORS[1]}">${A.mascotSvg('orangutan', 74)}</span><span style="--tc:${COLORS[2]}">${A.mascotSvg('cendrawasih', 74)}</span><span style="--tc:${COLORS[3]}">${A.mascotSvg('harimau', 74)}</span></div>
    </div>`;
  }

  const screens = {};
  screens.home = {
    render: () => `${ornaments()}${header()}
      <main class="hero">
        <div class="hero-text">
          <h1 class="game-title">Monopoli <span>Digit</span></h1>
          <p class="hero-sub">Jelajahi Kota, Kuasai Bilangan!</p>
          <p class="hero-desc">Petualangan seru mempelajari bilangan biner, oktal, dan heksadesimal. Lempar dadu, kuasai properti, dan kumpulkan Poin Belajar bersama timmu.</p>
          <div class="hero-cta">
            <button class="btn btn-primary btn-lg" data-go="setup" data-autofocus>Mulai Bermain</button>
            <button class="btn btn-secondary btn-lg" data-go="howto">Cara Bermain</button>
          </div>
          <nav class="sec-menu" aria-label="Menu lain">
            <button data-go="leaderboard">${I.trophy(18)}Peringkat</button>
            <button data-go="howto">${I.book(18)}Cara Bermain</button>
            <button data-action="about">${I.info(18)}Tentang</button>
          </nav>
        </div>
        ${heroArt()}
      </main>
      <footer class="foot">Media pembelajaran Informatika: sistem bilangan biner, oktal, dan heksadesimal.</footer>`,
    bind: () => { const b = $('[data-autofocus]'); b && b.focus(); }
  };

  /* =====================================================================
     SCREEN 02 — CARA BERMAIN
     ===================================================================== */
  screens.howto = {
    render: () => {
      const cards = [
        ['Lempar Dadu', 'Lempar dua dadu untuk menentukan berapa petak bidak maju.', `<span class="ill-dice">${A.dieSvg(4, 56)}${A.dieSvg(2, 56)}</span>`],
        ['Jelajahi Papan', 'Ikuti petak yang ditempati: kota, kartu Takdir, atau Musibah.', `<span class="ill-board">${heroArt().match(/<div class="mini-board">[\s\S]*?<\/div><\/div>/)[0].replace('</div></div>', '</div></div>')}</span>`],
        ['Jawab Kartu Soal', 'Ubah bilangan biner, oktal, dan heksadesimal. Ada pembahasannya.', `<span class="ill-q"><b>1010<sub>2</sub> = ?</b><i>8</i><i>10</i><i>12</i></span>`],
        ['Kumpulkan Poin', 'Jawaban benar memberi Poin Belajar dan membuka pembelian properti.', `<span class="ill-coin">${A.coinSvg(46)}${A.coinSvg(34)}${A.coinSvg(26)}</span>`]
      ];
      return `${ornaments()}${header()}
      <main class="page">
        <h2 class="page-title">Cara Bermain</h2>
        <p class="page-lead">Empat langkah, dari lempar dadu sampai juara.</p>
        <div class="how-grid">${cards.map((c, i) => `
          <article class="card how-card">
            <span class="how-num">${i + 1}</span>
            <div class="how-ill">${c[2]}</div>
            <h3>${c[0]}</h3>
            <p>${c[1]}</p>
          </article>`).join('')}</div>
        <div class="page-actions">
          <button class="btn btn-secondary" data-go="home">Kembali</button>
          <button class="btn btn-primary" data-go="setup">Mengerti, Mulai Bermain</button>
        </div>
      </main>`;
    }
  };

  /* =====================================================================
     SCREEN 03 — PEMILIHAN MODE DAN TIM
     ===================================================================== */
  function seg(name, value, options) {
    return `<div class="seg" role="radiogroup" aria-label="${name}">${options.map((o) =>
      `<button type="button" role="radio" aria-checked="${String(o[0]) === String(value)}" class="${String(o[0]) === String(value) ? 'on' : ''}" data-seg="${name}" data-val="${o[0]}">${o[1]}${o[2] ? `<small>${o[2]}</small>` : ''}</button>`).join('')}</div>`;
  }
  function teamsPanel() {
    return setup.teams.slice(0, setup.count).map((t, i) => `
      <div class="card team-setup" data-t="${i}">
        <div class="ts-top">
          <span class="pawn pawn-lg" style="--tc:${t.color}">${A.mascotSvg(t.mascot, 52)}</span>
          <label class="field"><span>Nama Tim ${i + 1}</span>
            <input type="text" maxlength="16" value="${esc(t.name)}" data-name="${i}" autocomplete="off"></label>
        </div>
        <div class="ts-row"><span class="ts-label">Maskot</span>
          <div class="ts-opts">${Object.keys(MASCOT).map((m) => `<button type="button" class="mpick ${t.mascot === m ? 'on' : ''}" data-mascot="${i}:${m}" aria-label="${MASCOT[m]}" aria-pressed="${t.mascot === m}">${A.mascotSvg(m, 38)}</button>`).join('')}</div></div>
        <div class="ts-row"><span class="ts-label">Warna</span>
          <div class="ts-opts">${COLORS.map((c, ci) => `<button type="button" class="cpick ${t.color === c ? 'on' : ''}" style="--c:${c}" data-color="${i}:${c}" aria-label="Warna ${['hijau', 'oranye', 'ungu', 'biru'][ci]}" aria-pressed="${t.color === c}"></button>`).join('')}</div></div>
      </div>`).join('');
  }
  screens.setup = {
    render: () => `${ornaments()}${header()}
      <main class="page page-setup">
        <h2 class="page-title">Atur Pertandingan</h2>
        <div class="setup-cols">
          <section class="setup-left">
            <div class="card"><h3>Jumlah Tim</h3>${seg('count', setup.count, [[2, '2 Tim'], [3, '3 Tim'], [4, '4 Tim']])}</div>
            <div class="card"><h3>Mode Bermain</h3>${seg('mode', setup.mode, [['device', 'Tim per Perangkat', 'Tiap tim punya perangkat sendiri'], ['turn', 'Bergantian', 'Semua tim memakai satu layar']])}</div>
            <div class="card"><h3>Durasi</h3>${seg('duration', setup.duration, [['minutes', '25 Menit'], ['rounds', '3 Putaran']])}</div>
            <div class="card"><label class="field"><span>Kelas (opsional)</span><input type="text" maxlength="24" id="class-name" value="${esc(setup.className)}" placeholder="Contoh: X-2" autocomplete="off"></label></div>
          </section>
          <section class="setup-right" id="teams-panel" aria-label="Pengaturan tim">${teamsPanel()}</section>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" data-go="home">Kembali</button>
          <button class="btn btn-primary" id="start-game">Mulai Permainan</button>
        </div>
      </main>`,
    bind() {
      const rerenderTeams = () => { $('#teams-panel').innerHTML = teamsPanel(); };
      $$('[data-seg]').forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.seg, v = b.dataset.val;
        setup[k] = k === 'count' ? Number(v) : v;
        $$(`[data-seg="${k}"]`).forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
        if (k === 'count') rerenderTeams();
      }));
      $('#class-name').addEventListener('input', (e) => { setup.className = e.target.value; });
      $('#teams-panel').addEventListener('input', (e) => {
        if (e.target.dataset.name !== undefined) {
          setup.teams[Number(e.target.dataset.name)].name = e.target.value;
          const pv = e.target.closest('.team-setup'); void pv;
        }
      });
      $('#teams-panel').addEventListener('click', (e) => {
        const m = e.target.closest('[data-mascot]');
        const c = e.target.closest('[data-color]');
        if (m) {
          const [i, key] = m.dataset.mascot.split(':'); const t = setup.teams[+i];
          const other = setup.teams.findIndex((x, xi) => xi !== +i && x.mascot === key);
          const defaultName = 'Tim ' + MASCOT[t.mascot];
          if (other > -1) { // tukar maskot agar tidak kembar
            const o = setup.teams[other];
            const od = 'Tim ' + MASCOT[o.mascot];
            o.mascot = t.mascot; if (o.name === od) o.name = 'Tim ' + MASCOT[o.mascot];
          }
          t.mascot = key; if (t.name === defaultName) t.name = 'Tim ' + MASCOT[key];
          rerenderTeams();
        } else if (c) {
          const [i, col] = c.dataset.color.split(':'); const t = setup.teams[+i];
          const other = setup.teams.findIndex((x, xi) => xi !== +i && x.color === col);
          if (other > -1) setup.teams[other].color = t.color;
          t.color = col; rerenderTeams();
        }
      });
      $('#start-game').addEventListener('click', () => {
        MD.audio.unlock();
        GM.newGame(setup);
        logLines = []; lastDice = [null, null]; busy = false; paused = 0;
        go('game');
      });
    }
  };

  /* =====================================================================
     SCREEN 04 — GAMEPLAY
     ===================================================================== */
  const SPECIAL = {
    start: ['MULAI', 'flag', 'tile-start'], jail: ['PENJARA', 'lock', 'tile-jail'], rest: ['REHAT', 'pause', 'tile-rest'],
    gojail: ['MASUK PENJARA', 'lock', 'tile-gojail'], takdir: ['TAKDIR', 'star', 'tile-takdir'],
    musibah: ['MUSIBAH', 'cloud', 'tile-musibah'], bonus: ['KUIS BONUS', 'zap', 'tile-bonus']
  };
  const specialLabel = { start: 'Mulai', jail: 'Penjara', rest: 'Rehat', gojail: 'Masuk Penjara', takdir: 'Takdir', musibah: 'Musibah', bonus: 'Kuis Bonus' };

  function tileHtml(t) {
    const pos = `style="grid-row:${t.grid.r + 1};grid-column:${t.grid.c + 1}"`;
    if (t.t === 'city') {
      const z = ZONE[t.zone];
      return `<div class="tile tile-city" data-tile="${t.index}" style="grid-row:${t.grid.r + 1};grid-column:${t.grid.c + 1};--z:${z.color}">
        <div class="tile-band"><span>${t.name}</span></div>
        <div class="tile-art">${A.cityArt(t.motif, z.color, 64)}</div>
        <div class="tile-price">${rpShort(t.price)}</div>
        <span class="tile-own" aria-hidden="true"></span>
        <div class="pawns"></div></div>`;
    }
    const sp = SPECIAL[t.t];
    return `<div class="tile tile-special ${sp[2]}" ${pos} data-tile="${t.index}">
      <span class="tile-ico">${I[sp[1]](26)}</span><span class="tile-label">${specialLabel[t.t]}</span><div class="pawns"></div></div>`;
  }
  const pawn = (tm, size, active) => `<span class="pawn ${active ? 'active' : ''}" style="--tc:${tm.color}" title="${esc(tm.name)}">${A.mascotSvg(tm.mascot, size || 24)}</span>`;

  function trackHtml() {
    return `<div class="track" id="track" aria-label="Jalur permainan">${GM.tiles.map((t) => {
      const col = t.t === 'city' ? ZONE[t.zone].color : '#A6B88B';
      return `<div class="chip-tile" data-tile="${t.index}" style="--z:${col}"><b>${t.t === 'city' ? t.name : specialLabel[t.t]}</b><div class="pawns"></div></div>`;
    }).join('')}</div>`;
  }

  function gameHeaderMid(G) {
    const timer = G.duration === 'minutes' ? `<span class="chip chip-timer">${I.clock(18)}<b id="timer-text">${fmtTime(G.remaining)}</b></span>` : '';
    const round = `<span class="chip">Putaran <b id="round-text">${Math.min(G.round, G.totalRounds)}${G.duration === 'rounds' ? '/' + G.totalRounds : ''}</b></span>`;
    return `${timer}${round}<span class="chip chip-soft">${G.mode === 'device' ? 'Tim per Perangkat' : 'Bergantian'}</span>`;
  }
  const fmtTime = (s) => `${String(Math.floor(Math.max(s, 0) / 60)).padStart(2, '0')}:${String(Math.max(s, 0) % 60).padStart(2, '0')}`;

  screens.game = {
    render() {
      const G = GM.game();
      return `${header({ mid: gameHeaderMid(G), extra: '<button class="btn btn-warning btn-sm" data-action="exit">Akhiri Permainan</button>' })}
      <main class="play">
        <section class="board-wrap" aria-label="Papan permainan">
          <div class="board" id="board">
            ${GM.tiles.map(tileHtml).join('')}
            <div class="board-center" id="board-center"></div>
          </div>
          ${trackHtml()}
        </section>
        <aside class="sidebar" id="sidebar" aria-label="Skor dan kontrol"></aside>
      </main>`;
    },
    bind() {
      refreshAll();
      MD.audio.startMusic();
      tickId = setInterval(() => {
        const G = GM.game();
        if (!G || G.ended || paused) return;
        if (G.duration === 'minutes' && G.remaining > 0) {
          G.remaining--;
          const el = $('#timer-text'); if (el) el.textContent = fmtTime(G.remaining);
          if (G.remaining === 0) { toast('Waktu habis! Permainan berakhir setelah giliran ini.', 'warn'); const c = $('.chip-timer'); c && c.classList.add('danger'); }
        }
      }, 1000);
    }
  };
  actions.exit = async () => {
    paused++;
    const v = await choice(`<div class="modal-body"><h3 class="modal-title">Akhiri permainan?</h3><p>Hasil sampai saat ini akan disimpan dan ditampilkan sebagai hasil akhir.</p></div>`,
      [{ label: 'Lanjut Bermain', value: 'stay', kind: 'secondary', focus: true }, { label: 'Akhiri Permainan', value: 'end', kind: 'warning' }], { cls: 'modal-sm', label: 'Konfirmasi keluar' });
    paused--;
    if (v === 'end') endGame();
  };

  function refreshPawns() {
    const G = GM.game();
    $$('.pawns').forEach((el) => {
      const i = Number(el.parentElement.dataset.tile);
      el.innerHTML = G.teams.filter((t) => t.pos === i).map((t) => pawn(t, 24, t.id === G.turn)).join('');
    });
    $$('.tile-city').forEach((el) => {
      const key = GM.tileOf(Number(el.dataset.tile)).key;
      const o = G.owners[key];
      if (o !== undefined) { el.classList.add('owned'); el.style.setProperty('--own', G.teams[o].color); el.title = 'Milik ' + G.teams[o].name; }
    });
    const cur = $(`.chip-tile[data-tile="${GM.current().pos}"]`);
    $$('.chip-tile').forEach((c) => c.classList.toggle('here', c === cur));
    if (cur && cur.scrollIntoView) { const tr = $('#track'); if (tr) tr.scrollLeft = cur.offsetLeft - tr.clientWidth / 2 + cur.clientWidth / 2; }
  }
  function refreshCenter() {
    const G = GM.game(); const t = GM.current();
    const el = $('#board-center'); if (!el) return;
    el.innerHTML = `${A.batikCorner('#244C3B', 0.16, 150)}
      <div class="center-inner">
        ${A.logo('lg')}
        <div class="turn-now"><span class="pawn pawn-lg" style="--tc:${t.color}">${A.mascotSvg(t.mascot, 52)}</span>
          <div><small>Giliran</small><strong>${esc(t.name)}</strong></div></div>
        <p class="center-log" aria-live="polite">${logLines.length ? esc(logLines[logLines.length - 1]) : 'Lempar dadu untuk memulai petualangan.'}</p>
        <div class="legend"><span><i style="background:${ZONE.biner.color}"></i>Biner</span><span><i style="background:${ZONE.oktal.color}"></i>Oktal</span><span><i style="background:${ZONE.heksa.color}"></i>Heksadesimal</span></div>
      </div>`;
  }
  function refreshSidebar() {
    const G = GM.game(); const cur = GM.current();
    const sb = $('#sidebar'); if (!sb) return;
    sb.innerHTML = `
      <div class="team-list">${G.teams.map((t) => `
        <div class="card team-card ${t.id === G.turn ? 'active' : ''}" style="--tc:${t.color}">
          ${pawn(t, 40, false).replace('class="pawn ', 'class="pawn pawn-md ')}
          <div class="tc-main"><strong>${esc(t.name)}</strong>
            <span class="tc-money">${A.coinSvg(16)}${rp(t.money)}</span>
            <span class="tc-meta">${t.props.length} properti${t.jailed ? ' · di penjara' : ''}</span></div>
          <div class="tc-score"><b>${t.points}</b><small>Poin Belajar</small></div>
        </div>`).join('')}</div>
      <div class="card dice-card">
        <div class="dice-row" id="dice-row" aria-live="polite">${A.dieSvg(lastDice[0] || 1, 66)}${A.dieSvg(lastDice[1] || 1, 66)}</div>
        <p class="dice-sum">${lastDice[0] ? `Hasil: <b>${lastDice[0] + lastDice[1]}</b> petak` : `Giliran ${esc(cur.name)}`}</p>
        <button class="btn btn-primary btn-block" id="roll-btn" ${busy || GM.game().ended ? 'disabled' : ''}>${cur.jailed ? 'Jawab Soal Penjara' : 'Lempar Dadu'}</button>
      </div>
      <div class="card log-card"><h4>Kejadian terakhir</h4>${logLines.length ? `<ul>${logLines.slice(-4).reverse().map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : '<p class="muted">Belum ada kejadian.</p>'}</div>`;
    const rb = $('#roll-btn'); if (rb) rb.addEventListener('click', onRoll);
  }
  function refreshAll() { refreshPawns(); refreshCenter(); refreshSidebar(); }
  const log = (s) => { logLines.push(s); if (logLines.length > 30) logLines.shift(); };

  /* ---------- alur giliran ---------- */
  async function onRoll() {
    if (busy) return;
    busy = true; MD.audio.unlock();
    const G = GM.game(); const t = GM.current();
    refreshSidebar();
    if (t.jailed) {
      const free = await jailFlow(t);
      if (!free) { log(`${t.name} masih di penjara.`); return finishTurn(); }
    }
    await rollAnimation();
    const steps = lastDice[0] + lastDice[1];
    log(`${t.name} melempar ${lastDice[0]} + ${lastDice[1]} = ${steps}.`);
    await movePawn(t, steps);
    await landing(t, 0);
    await finishTurn();
  }
  async function rollAnimation() {
    MD.audio.sfx('roll');
    const row = $('#dice-row');
    for (let i = 0; i < 9; i++) {
      const a = MD.questions.rnd(1, 6), b = MD.questions.rnd(1, 6);
      if (row) row.innerHTML = `<span class="shake">${A.dieSvg(a, 66)}</span><span class="shake">${A.dieSvg(b, 66)}</span>`;
      await wait(75);
    }
    lastDice = GM.rollDice();
    refreshSidebar();
    await wait(250);
  }
  async function movePawn(t, steps) {
    const before = t.pos;
    for (let s = 0; s < steps; s++) {
      const r = GM.advance(t, 1);
      MD.audio.sfx('step');
      refreshPawns();
      if (r.passedStart) { MD.audio.sfx('coin'); toast(`${t.name} melewati Mulai: +${rp(CFG.economy.pass_start)}`, 'good'); log(`${t.name} melewati Mulai dan menerima ${rp(CFG.economy.pass_start)}.`); }
      await wait(210);
    }
    void before;
    refreshSidebar();
  }
  async function finishTurn() {
    const t = GM.current();
    t.stats.turns++;
    const ended = GM.nextTurn();
    busy = false; lastDice = [null, null];
    if (ended) return endGame();
    refreshAll();
    const n = GM.current();
    toast(`Giliran ${n.name}`);
  }
  function endGame() {
    const G = GM.game();
    G.ended = true;
    if (!G.saved) { GM.saveHistory(); G.saved = true; }
    MD.audio.sfx('win');
    go('results');
  }

  /* ---------- petak: efek pendaratan ---------- */
  async function landing(t, depth) {
    const tile = GM.tileOf(t.pos);
    const G = GM.game();
    switch (tile.t) {
      case 'city': {
        const owner = G.owners[tile.key];
        if (owner === t.id) { log(`${t.name} mendarat di ${tile.name}, properti miliknya.`); toast('Ini properti milik timmu.'); break; }
        if (owner !== undefined) { await rentFlow(t, owner, tile); break; }
        await propertyFlow(t, tile);
        break;
      }
      case 'takdir': await takdirFlow(t, depth); break;
      case 'musibah': await musibahFlow(t); break;
      case 'bonus': await bonusFlow(t); break;
      case 'gojail':
        await choice(cardHtml('jail', 'Masuk Penjara', 'Timmu dipindahkan ke Penjara. Pada giliran berikutnya, jawab satu soal Level 1 dengan benar agar bisa melempar dadu lagi.', 'Penjara'), [{ label: 'Mengerti', value: 'ok', focus: true }], { label: 'Penjara' });
        t.pos = 7; t.jailed = true; log(`${t.name} masuk penjara.`); refreshPawns(); await wait(200);
        break;
      case 'jail': log(`${t.name} hanya berkunjung ke penjara.`); toast('Hanya berkunjung ke Penjara.'); break;
      case 'rest': log(`${t.name} beristirahat sejenak.`); toast('Rehat sejenak. Tidak ada kejadian.'); break;
      case 'start': log(`${t.name} berhenti di Mulai.`); toast('Berhenti di Mulai.'); break;
    }
    refreshAll();
  }

  function cardHtml(kind, title, text, tag, extra) {
    const art = {
      takdir: `<svg viewBox="0 0 100 100" width="90" height="90" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#FBD5E0"/><path d="M50 12l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="#E9B94F" stroke="#B88A2A" stroke-width="3" stroke-linejoin="round"/></svg>`,
      musibah: `<svg viewBox="0 0 100 100" width="90" height="90" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#FBDDC9"/><path d="M30 62a14 14 0 0 1-1-28 20 20 0 0 1 39-3 16 16 0 0 1 2 31z" fill="#8B8B8B"/><path d="M52 52l-9 16h10l-7 18 17-23H52l8-11z" fill="#E9B94F" stroke="#B88A2A" stroke-width="2" stroke-linejoin="round"/></svg>`,
      jail: `<svg viewBox="0 0 100 100" width="90" height="90" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#E6E2D6"/><rect x="24" y="24" width="52" height="52" rx="6" fill="#FFFDF7" stroke="#604C3B" stroke-width="4"/><path d="M36 24v52M50 24v52M64 24v52" stroke="#604C3B" stroke-width="5"/></svg>`,
      bonus: `<svg viewBox="0 0 100 100" width="90" height="90" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#F5E6B8"/><path d="M56 10L28 54h20l-4 36 28-46H52z" fill="#E9B94F" stroke="#B88A2A" stroke-width="3" stroke-linejoin="round"/></svg>`,
      rent: `<svg viewBox="0 0 100 100" width="90" height="90" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#E6E2D6"/><rect x="24" y="40" width="52" height="34" rx="4" fill="#FFFDF7" stroke="#604C3B" stroke-width="4"/><path d="M20 42l30-24 30 24z" fill="#244C3B"/></svg>`
    }[kind] || '';
    return `<div class="modal-body card-event card-${kind}">
      <div class="ev-art">${art}</div>
      <span class="ev-tag">${tag}</span>
      <h3 class="modal-title">${title}</h3>
      <p class="ev-text">${text}</p>${extra || ''}</div>`;
  }

  async function takdirFlow(t, depth) {
    const c = MD.questions.pick(GM.takdirCards());
    MD.audio.sfx('card');
    let cons = '';
    if (c.money) cons = `<p class="ev-cons good">+${rp(c.money)}</p>`;
    if (c.move) cons = `<p class="ev-cons good">Maju ${c.move} petak</p>`;
    await choice(cardHtml('takdir', c.title, c.text, 'Kartu Takdir', cons), [{ label: 'Lanjutkan', value: 'ok', focus: true }], { label: 'Kartu Takdir' });
    if (c.money) { t.money += c.money; MD.audio.sfx('coin'); log(`${t.name} mendapat ${rp(c.money)} dari Takdir.`); }
    if (c.move) {
      log(`${t.name} maju ${c.move} petak lewat Takdir.`);
      await movePawn(t, c.move);
      if (depth < 1) await landing(t, depth + 1);
    }
  }

  async function musibahFlow(t) {
    const ev = MD.questions.pick(GM.musibahEvents);
    const level = GM.pickLevel();
    const q = GM.makeQuestion(null, level);
    const loss = CFG.economy.musibah_loss;
    MD.audio.sfx('bad');
    await choice(cardHtml('musibah', ev[0], `${ev[1]} Jawab soal Level ${level} dengan benar agar timmu selamat.`, 'Kartu Musibah', `<p class="ev-cons bad">Jika salah: kehilangan ${rp(loss)}</p>`), [{ label: 'Jawab Soal', value: 'ok', focus: true }], { label: 'Kartu Musibah' });
    const res = await ask(t, q);
    let cons;
    if (res.ok) { cons = 'Timmu terhindar dari musibah.'; log(`${t.name} selamat dari ${ev[0]}.`); }
    else { const lost = Math.min(loss, Math.max(t.money, 0)); t.money -= lost; cons = `Timmu kehilangan ${rp(lost)}.`; log(`${t.name} kehilangan ${rp(lost)} karena ${ev[0]}.`); }
    await feedback(q, res, { consequence: cons });
  }

  async function bonusFlow(t) {
    const v = await choice(cardHtml('bonus', 'Kuis Bonus', 'Jawab satu soal. Jika benar, Poin Belajar yang kamu dapat dilipatgandakan dua kali.', 'Petak Khusus'), [{ label: 'Lewati', value: 'skip', kind: 'secondary' }, { label: 'Jawab Soal', value: 'go', focus: true }], { label: 'Kuis Bonus' });
    if (v === 'skip') { log(`${t.name} melewati Kuis Bonus.`); return; }
    const q = GM.makeQuestion();
    const res = await ask(t, q, { multiplier: 2 });
    log(res.ok ? `${t.name} menang Kuis Bonus +${res.gained} poin.` : `${t.name} belum tepat di Kuis Bonus.`);
    await feedback(q, res, { consequence: res.ok ? 'Poin Belajar dilipatgandakan dua kali.' : 'Tidak ada pengurangan poin.' });
  }

  async function jailFlow(t) {
    const q = GM.makeQuestion(null, 1);
    const v = await choice(cardHtml('jail', 'Timmu di Penjara', 'Jawab satu soal Level 1 dengan benar untuk bebas dan melempar dadu. Jika salah atau dilewati, giliran ini hangus.', 'Penjara'), [{ label: 'Lewati Giliran', value: 'skip', kind: 'secondary' }, { label: 'Jawab Soal', value: 'go', focus: true }], { label: 'Penjara' });
    if (v === 'skip') return false;
    const res = await ask(t, q);
    if (res.ok) { t.jailed = false; log(`${t.name} bebas dari penjara.`); }
    await feedback(q, res, { consequence: res.ok ? 'Timmu bebas! Lempar dadu sekarang.' : 'Timmu belum bebas. Giliran ini dilewati.' });
    return res.ok;
  }

  async function rentFlow(t, ownerIdx, city) {
    const G = GM.game(); const owner = G.teams[ownerIdx];
    const due = GM.rentOf(city);
    const head = `<div class="prop-mini">${A.cityArt(city.motif, ZONE[city.zone].color, 150)}<div><strong>${city.name}</strong><small>${ZONE[city.zone].label}</small></div></div>`;
    await choice(cardHtml('rent', 'Bayar Sewa', `${city.name} milik ${esc(owner.name)}. Timmu membayar sewa sebesar ${rp(due)}.`, 'Properti Tim Lain', head), [{ label: 'Bayar Sewa', value: 'ok', focus: true }], { label: 'Bayar sewa' });
    const r = GM.payRent(t, ownerIdx, city);
    MD.audio.sfx('coin');
    log(`${t.name} membayar sewa ${rp(r.paid)} ke ${owner.name}.`);
  }

  function propertyCard(city, extra) {
    const z = ZONE[city.zone];
    return `<div class="modal-body prop-card" style="--z:${z.color}">
      <div class="prop-art">${A.cityArt(city.motif, z.color, 260)}</div>
      <div class="prop-info">
        <span class="badge badge-zone" style="--z:${z.color}">${z.label}</span>
        <h3 class="modal-title">${city.name}</h3>
        <p class="prop-price">${A.coinSvg(22)}<b>${rp(city.price)}</b></p>
        <p class="prop-rent">Sewa jika tim lain mendarat: ${rp(GM.rentOf(city))}</p>
        ${extra}
      </div></div>`;
  }
  async function propertyFlow(t, city) {
    log(`${t.name} mendarat di ${city.name}.`);
    const instr = `<p class="prop-note">${I.key(18)} Untuk membeli properti ini, jawab satu soal ${ZONE[city.zone].short} dengan benar.</p>`;
    const v = await choice(propertyCard(city, instr), [{ label: 'Lewati', value: 'skip', kind: 'secondary' }, { label: 'Jawab Soal', value: 'go', focus: true }], { cls: 'modal-prop', label: 'Kartu Properti ' + city.name });
    if (v === 'skip') return;
    const q = GM.makeQuestion(city.zone);
    const res = await ask(t, q);
    await feedback(q, res, { consequence: res.ok ? 'Jawaban benar! Kamu boleh membeli properti ini.' : 'Properti belum dapat dibeli pada giliran ini.' });
    if (!res.ok) { log(`${t.name} belum bisa membeli ${city.name}.`); return; }
    if (t.money < city.price) {
      await choice(propertyCard(city, `<p class="prop-note warn">Uang timmu (${rp(t.money)}) belum cukup untuk membeli properti ini.</p>`), [{ label: 'Mengerti', value: 'ok', focus: true }], { cls: 'modal-prop', label: 'Uang belum cukup' });
      return;
    }
    const d = await choice(propertyCard(city, `<p class="prop-note good">${I.check(18)} Jawabanmu benar. Beli ${city.name} sekarang?</p>`), [{ label: 'Lewati Pembelian', value: 'skip', kind: 'secondary' }, { label: 'Beli Properti', value: 'buy', focus: true }], { cls: 'modal-prop', label: 'Beli properti' });
    if (d === 'buy' && GM.buy(t, city.key)) { MD.audio.sfx('coin'); log(`${t.name} membeli ${city.name} seharga ${rp(city.price)}.`); toast(`${city.name} menjadi milik ${t.name}!`, 'good'); }
    refreshAll();
  }

  /* ---------- kartu soal & feedback ---------- */
  async function ask(team, q, opts) {
    const r = await askQuestion(q);
    const res = GM.answer(team, q, r.idx, r.elapsed, opts);
    res.timeout = r.timeout; res.idx = r.idx;
    MD.audio.sfx(res.ok ? 'correct' : 'wrong');
    refreshSidebar();
    return res;
  }
  function askQuestion(q) {
    return new Promise((resolve) => {
      const z = ZONE[q.zone]; const limit = S.timer;
      const html = `<div class="q-head">
          <span class="q-label">Kartu Soal</span>
          <span class="badge badge-level l${q.level}">Level ${q.level}</span>
          <span class="badge badge-zone" style="--z:${z.color}">${z.label}</span>
          ${limit ? `<span class="q-timer" id="q-timer">${I.clock(18)}<b id="q-sec">${limit}</b>s</span>` : ''}
        </div>
        ${limit ? `<div class="q-bar"><i id="q-bar"></i></div>` : ''}
        <h3 class="q-text">${q.prompt}</h3>
        <div class="q-opts" role="radiogroup" aria-label="Pilihan jawaban">${q.options.map((o, i) =>
          `<button class="opt" role="radio" aria-checked="false" data-i="${i}"><span class="opt-key">${'ABCD'[i]}</span><span class="opt-text">${o}</span></button>`).join('')}</div>
        <div class="modal-actions"><button class="btn btn-primary" id="q-ok" disabled>Konfirmasi Jawaban</button></div>`;
      const m = openModal(html, { cls: 'modal-question', label: 'Kartu Soal' });
      let sel = null; const t0 = Date.now(); let iv = null;
      const finish = (idx, timeout) => {
        clearInterval(iv); document.removeEventListener('keydown', key);
        m.close(); resolve({ idx, timeout: !!timeout, elapsed: (Date.now() - t0) / 1000 });
      };
      const choose = (i) => {
        sel = i;
        $$('.opt', m.el).forEach((o) => { const on = Number(o.dataset.i) === i; o.classList.toggle('on', on); o.setAttribute('aria-checked', on); });
        $('#q-ok', m.el).disabled = false;
      };
      $$('.opt', m.el).forEach((o) => o.addEventListener('click', () => choose(Number(o.dataset.i))));
      $('#q-ok', m.el).addEventListener('click', () => sel !== null && finish(sel));
      const key = (e) => {
        const k = e.key.toLowerCase(); const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        if (k in map) choose(map[k]);
        else if (k === 'enter' && sel !== null && document.activeElement.tagName !== 'BUTTON') finish(sel);
      };
      document.addEventListener('keydown', key);
      if (limit) {
        iv = setInterval(() => {
          const left = Math.max(0, limit - (Date.now() - t0) / 1000);
          const bar = $('#q-bar', m.el), sec = $('#q-sec', m.el);
          if (bar) bar.style.width = (left / limit * 100) + '%';
          if (sec) sec.textContent = Math.ceil(left);
          if (left <= limit * 0.25) { const tm = $('#q-timer', m.el); tm && tm.classList.add('danger'); }
          if (left <= 0) finish(null, true);
        }, 100);
      }
    });
  }
  function feedback(q, res, opts) {
    opts = opts || {};
    return new Promise((resolve) => {
      const ok = res.ok;
      const title = ok ? 'Jawaban Benar' : res.timeout ? 'Waktu Habis' : 'Belum Tepat';
      const steps = `<ol class="steps">${q.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
      const badges = (res.newBadges || []).map((b) => `<div class="new-badge">${A.badgeSvg(b, 44)}<span>Lencana baru: <b>${A.badgeDefs[b].name}</b></span></div>`).join('');
      const html = `<div class="fb-head ${ok ? 'ok' : 'no'}">
          <span class="fb-ico">${ok ? I.check(30) : I.cross(30)}</span>
          <div><h3>${title}</h3>${ok ? `<span class="points-chip">${A.coinSvg(18)}+${res.gained} Poin Belajar</span>` : `<p class="fb-answer">Jawaban yang benar: <strong>${q.answerHtml}</strong></p>`}</div>
        </div>
        <div class="fb-body">
          <h4>Pembahasan</h4>
          <div id="fb-steps">${S.auto ? steps : `<button class="btn btn-secondary btn-sm" id="fb-show">Tampilkan Pembahasan</button>`}</div>
          ${opts.consequence ? `<p class="fb-cons ${ok ? 'good' : 'bad'}">${opts.consequence}</p>` : ''}
          ${badges}
        </div>
        <div class="modal-actions"><button class="btn btn-primary" id="fb-next" data-autofocus>${ok ? 'Lanjutkan' : 'Mengerti dan Lanjutkan'}</button></div>`;
      const m = openModal(html, { cls: 'modal-feedback ' + (ok ? 'is-ok' : 'is-no'), label: title });
      const sh = $('#fb-show', m.el);
      if (sh) sh.addEventListener('click', () => { $('#fb-steps', m.el).innerHTML = steps; });
      $('#fb-next', m.el).addEventListener('click', () => { m.close(); resolve(); });
    });
  }

  /* =====================================================================
     SCREEN 09 — PAPAN PERINGKAT
     ===================================================================== */
  function badgeIcons(list, size) {
    return list && list.length ? `<span class="badge-row">${list.map((b) => `<span title="${A.badgeDefs[b].name}">${A.badgeSvg(b, size || 26)}</span>`).join('')}</span>` : '<span class="muted">–</span>';
  }
  function rankRow(rec, rank) {
    return `<li class="rank-row"><span class="rank-n r${rank}">${rank}</span>
      <span class="pawn" style="--tc:${rec.color}">${A.mascotSvg(rec.mascot, 36)}</span>
      <span class="rank-name"><strong>${esc(rec.name)}</strong>${rec.date ? `<small>${new Date(rec.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}${rec.className ? ' · ' + esc(rec.className) : ''}</small>` : ''}</span>
      <span class="rank-correct">${rec.correct}<small>benar</small></span>
      ${badgeIcons(rec.badges)}
      <span class="rank-pts"><b>${rec.points}</b><small>Poin Belajar</small></span></li>`;
  }
  function recsFromGame(G) {
    return GM.ranking(G.teams).map((t) => ({ name: t.name, mascot: t.mascot, color: t.color, points: t.points, correct: t.stats.correct, badges: t.badges }));
  }
  function podium(list) {
    if (!list.length) return '';
    const order = [1, 0, 2].filter((i) => list[i]);
    return `<div class="podium">${order.map((i) => {
      const r = list[i];
      return `<div class="pod pod-${i + 1}"><span class="pawn pawn-xl" style="--tc:${r.color}">${A.mascotSvg(r.mascot, 72)}</span>
        <strong>${esc(r.name)}</strong><span class="pod-pts"><b>${r.points}</b> poin</span>
        <div class="pod-step"><span>${i + 1}</span></div></div>`;
    }).join('')}</div>`;
  }
  screens.leaderboard = {
    render() {
      const G = GM.game(); const hist = GM.history();
      let list = [], note = '';
      if (lbTab === 'now') {
        if (G) { list = recsFromGame(G); note = G.ended ? 'Hasil pertandingan terakhir.' : 'Peringkat sementara pertandingan yang sedang berjalan.'; }
        else if (hist[0]) { list = hist[0].teams.slice().sort((a, b) => b.points - a.points || b.correct - a.correct); note = 'Hasil pertandingan terakhir yang tersimpan.'; }
      } else {
        list = hist.flatMap((h) => h.teams.map((t) => ({ ...t, date: h.date, className: h.className })))
          .sort((a, b) => b.points - a.points || b.correct - a.correct).slice(0, 20);
        note = `Dari ${hist.length} pertandingan yang tersimpan di perangkat ini.`;
      }
      const top = list.slice(0, 3), rest = list.slice(3);
      return `${ornaments()}${header()}
      <main class="page page-lb">
        <h2 class="page-title">Papan Peringkat</h2>
        <div class="tabs" role="tablist">
          <button role="tab" aria-selected="${lbTab === 'now'}" class="${lbTab === 'now' ? 'on' : ''}" data-tab="now">Pertandingan Ini</button>
          <button role="tab" aria-selected="${lbTab === 'all'}" class="${lbTab === 'all' ? 'on' : ''}" data-tab="all">Seluruh Kelas</button>
        </div>
        ${list.length ? `<p class="page-lead">${note} Poin Belajar hanya berasal dari jawaban benar.</p>
          ${podium(top)}
          ${rest.length ? `<ol class="rank-list" start="4">${rest.map((r, i) => rankRow(r, i + 4)).join('')}</ol>` : ''}`
          : `<div class="card empty"><h3>Belum ada pertandingan</h3><p>Mainkan satu pertandingan sampai selesai, lalu hasilnya muncul di sini.</p><button class="btn btn-primary" data-go="setup">Mulai Bermain</button></div>`}
        <div class="page-actions">
          <button class="btn btn-secondary" data-go="home">Kembali ke Beranda</button>
          ${hist.length ? `<button class="btn btn-primary" data-go="teacher">Ringkasan untuk Guru</button>` : ''}
        </div>
      </main>`;
    },
    bind() { $$('[data-tab]').forEach((b) => b.addEventListener('click', () => { lbTab = b.dataset.tab; go('leaderboard'); })); }
  };

  /* =====================================================================
     SCREEN 11 — HASIL AKHIR
     ===================================================================== */
  screens.results = {
    render() {
      const G = GM.game();
      if (!G) return `${header()}<main class="page"><div class="card empty"><h3>Belum ada permainan</h3><button class="btn btn-primary" data-go="setup">Mulai Bermain</button></div></main>`;
      const rk = GM.ranking(G.teams); const w = rk[0];
      const tied = rk.filter((t) => t.points === w.points && t.stats.correct === w.stats.correct);
      const isTie = tied.length > 1;
      return `${ornaments()}${header()}
      <main class="page page-results">
        <div class="res-hero">
          <div class="res-trophy">${A.trophySvg(150)}</div>
          <div class="res-win">
            <h2 class="page-title">Permainan Selesai</h2>
            <div class="winner" style="--tc:${w.color}"><span class="pawn pawn-xl" style="--tc:${w.color}">${A.mascotSvg(w.mascot, 84)}</span>
              <div><small>${isTie ? 'Hasil imbang' : 'Tim pemenang'}</small><strong>${isTie ? tied.map((t) => esc(t.name)).join(' & ') : esc(w.name)}</strong>
              <span class="points-chip lg">${A.coinSvg(22)}${w.points} Poin Belajar</span></div></div>
          </div>
        </div>
        <div class="res-grid">${rk.map((t, i) => `
          <article class="card res-card ${i === 0 ? 'first' : ''}" style="--tc:${t.color}">
            <header><span class="rank-n r${i + 1}">${i + 1}</span><span class="pawn" style="--tc:${t.color}">${A.mascotSvg(t.mascot, 40)}</span><strong>${esc(t.name)}</strong></header>
            <dl>
              <div><dt>Poin Belajar</dt><dd class="big">${t.points}</dd></div>
              <div><dt>Jawaban benar</dt><dd>${t.stats.correct}</dd></div>
              <div><dt>Properti</dt><dd>${t.props.length}</dd></div>
              <div><dt>Uang</dt><dd>${rp(t.money)}</dd></div>
            </dl>
            <div class="res-badges"><small>Lencana</small>${badgeIcons(t.badges, 34)}</div>
          </article>`).join('')}</div>
        <div class="page-actions">
          <button class="btn btn-secondary" data-go="home">Kembali ke Beranda</button>
          <button class="btn btn-secondary" data-go="teacher">Lihat Hasil Lengkap</button>
          <button class="btn btn-primary" data-go="setup">Main Lagi</button>
        </div>
      </main>`;
    },
    bind() { lbTab = 'now'; }
  };

  /* =====================================================================
     SCREEN 12 — RINGKASAN UNTUK GURU
     ===================================================================== */
  function teacherData() {
    const h = GM.history();
    return h[0] || null;
  }
  const pct = (c, w) => (c + w ? Math.round((c / (c + w)) * 100) : null);
  function csvReport(d) {
    const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
    const lines = [['Laporan Monopoli Digit'], ['Tanggal', new Date(d.date).toLocaleString('id-ID')], ['Kelas', d.className || '-'], ['Jumlah tim', d.teams.length], [],
      ['Tim', 'Poin Belajar', 'Benar', 'Salah', 'Akurasi (%)', 'Properti']];
    d.teams.forEach((t) => lines.push([t.name, t.points, t.correct, t.wrong, pct(t.correct, t.wrong) ?? '-', t.props]));
    lines.push([], ['Penguasaan materi', 'Benar', 'Salah', 'Akurasi (%)']);
    Object.keys(ZONE).forEach((z) => {
      const c = d.teams.reduce((a, t) => a + t.zone[z].c, 0), w = d.teams.reduce((a, t) => a + t.zone[z].w, 0);
      lines.push([ZONE[z].label, c, w, pct(c, w) ?? '-']);
    });
    lines.push([], ['Jenis soal paling banyak salah', 'Salah', 'Total dijawab']);
    d.missed.filter((m) => m.wrong > 0).sort((a, b) => b.wrong - a.wrong).forEach((m) => lines.push([m.tag, m.wrong, m.total]));
    return '\ufeff' + lines.map((r) => r.map(q).join(',')).join('\n');
  }
  screens.teacher = {
    render() {
      const d = teacherData();
      if (!d) return `${ornaments()}${header()}<main class="page"><h2 class="page-title">Ringkasan untuk Guru</h2><div class="card empty"><h3>Belum ada data</h3><p>Ringkasan dibuat dari hasil pertandingan. Selesaikan satu permainan dulu.</p><button class="btn btn-primary" data-go="setup">Mulai Bermain</button></div></main>`;
      const tc = d.teams.reduce((a, t) => a + t.correct, 0), tw = d.teams.reduce((a, t) => a + t.wrong, 0);
      const zones = Object.keys(ZONE).map((z) => {
        const c = d.teams.reduce((a, t) => a + t.zone[z].c, 0), w = d.teams.reduce((a, t) => a + t.zone[z].w, 0);
        return { z, c, w, p: pct(c, w) };
      });
      const missed = d.missed.filter((m) => m.wrong > 0).sort((a, b) => b.wrong - a.wrong || b.total - a.total).slice(0, 5);
      return `${ornaments()}${header()}
      <main class="page page-teacher">
        <h2 class="page-title">Ringkasan untuk Guru</h2>
        <div class="info-row">
          <div class="card score-card"><small>Tanggal</small><strong>${new Date(d.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></div>
          <div class="card score-card"><small>Kelas</small><strong>${d.className ? esc(d.className) : 'Tidak diisi'}</strong></div>
          <div class="card score-card"><small>Jumlah tim</small><strong>${d.teams.length}</strong></div>
          <div class="card score-card"><small>Jawaban benar</small><strong class="good">${tc}</strong></div>
          <div class="card score-card"><small>Jawaban salah</small><strong class="bad">${tw}</strong></div>
        </div>
        <div class="teacher-cols">
          <section class="card">
            <h3>Hasil setiap tim</h3>
            <div class="table-wrap"><table class="tbl"><thead><tr><th>Tim</th><th>Poin</th><th>Benar</th><th>Salah</th><th>Akurasi</th><th>Properti</th></tr></thead><tbody>
              ${d.teams.slice().sort((a, b) => b.points - a.points).map((t) => `<tr><td><span class="td-team"><span class="pawn" style="--tc:${t.color}">${A.mascotSvg(t.mascot, 26)}</span>${esc(t.name)}</span></td><td><b>${t.points}</b></td><td>${t.correct}</td><td>${t.wrong}</td><td>${pct(t.correct, t.wrong) === null ? '–' : pct(t.correct, t.wrong) + '%'}</td><td>${t.props}</td></tr>`).join('')}
            </tbody></table></div>
          </section>
          <section class="card">
            <h3>Penguasaan materi</h3>
            <div class="bars">${zones.map((r) => `<div class="bar-row"><span>${ZONE[r.z].short}</span>
              <div class="bar"><i style="width:${r.p ?? 0}%;background:${ZONE[r.z].color}"></i></div>
              <b>${r.p === null ? 'Belum ada soal' : r.p + '%'}</b></div>`).join('')}</div>
            <p class="muted small">Persentase jawaban benar dari seluruh tim pada tiap zona.</p>
          </section>
        </div>
        <section class="card">
          <h3>Soal yang paling banyak salah dijawab</h3>
          ${missed.length ? `<ul class="missed">${missed.map((m) => `<li><span class="badge badge-zone" style="--z:${ZONE[m.zone].color}">${ZONE[m.zone].short}</span><span class="m-text"><strong>${m.tag}</strong><small>Contoh soal: ${m.example}</small></span><span class="m-n">${m.wrong} salah dari ${m.total}</span></li>`).join('')}</ul>` : '<p class="muted">Tidak ada jawaban salah pada pertandingan ini.</p>'}
        </section>
        <div class="page-actions">
          <button class="btn btn-secondary" data-go="home">Kembali ke Beranda</button>
          <button class="btn btn-primary" id="dl-report">${I.download(20)}Unduh Laporan</button>
        </div>
      </main>`;
    },
    bind() {
      const b = $('#dl-report'); const d = teacherData();
      if (b && d) b.addEventListener('click', () => {
        const blob = new Blob([csvReport(d)], { type: 'text/csv;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `laporan-monopoli-digit-${new Date(d.date).toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        toast('Laporan diunduh.', 'good');
      });
    }
  };

  /* =====================================================================
     SCREEN 10 — PENGATURAN (modal) & TENTANG
     ===================================================================== */
  async function openSettings() {
    paused++;
    const d = Object.assign({}, S);
    const body = () => `
      <div class="modal-body settings">
        <h3 class="modal-title">Pengaturan</h3>
        <div class="set-grid">
          <section class="card"><h4>Suara</h4>
            <label class="range"><span>Musik latar</span><input type="range" min="0" max="100" value="${d.music}" data-k="music"><b>${d.music}</b></label>
            <label class="range"><span>Efek suara</span><input type="range" min="0" max="100" value="${d.sfx}" data-k="sfx"><b>${d.sfx}</b></label>
          </section>
          <section class="card"><h4>Soal</h4>
            <span class="set-label">Tingkat soal</span>${seg('level', d.level, [['1', 'Level 1'], ['2', 'Level 2'], ['3', 'Level 3'], ['mix', 'Campur']])}
            <span class="set-label">Waktu menjawab</span>${seg('timer', d.timer, [['30', '30 detik'], ['60', '60 detik'], ['0', 'Tanpa batas']])}
            <label class="switch"><input type="checkbox" data-k="auto" ${d.auto ? 'checked' : ''}><i></i><span>Tampilkan pembahasan otomatis</span></label>
          </section>
          <section class="card"><h4>Tampilan</h4>
            <span class="set-label">Ukuran huruf</span>${seg('bigFont', d.bigFont ? '1' : '0', [['0', 'Normal'], ['1', 'Besar']])}
            <label class="switch"><input type="checkbox" data-k="contrast" ${d.contrast ? 'checked' : ''}><i></i><span>Mode kontras tinggi</span></label>
          </section>
        </div>
        <div class="modal-actions"><button class="btn btn-secondary" data-v="reset">Atur Ulang</button><button class="btn btn-secondary" data-v="cancel">Batal</button><button class="btn btn-primary" data-v="save">Simpan</button></div>
      </div>`;
    const m = openModal(body(), { cls: 'modal-settings', label: 'Pengaturan', dismiss: false });
    const bindIt = () => {
      $$('[data-k]', m.el).forEach((el) => el.addEventListener('input', () => {
        const k = el.dataset.k;
        if (el.type === 'checkbox') d[k] = el.checked; else { d[k] = Number(el.value); el.parentElement.querySelector('b').textContent = el.value; }
      }));
      $$('[data-seg]', m.el).forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.seg, v = b.dataset.val;
        if (k === 'level') d.level = v === 'mix' ? 'mix' : Number(v);
        if (k === 'timer') d.timer = Number(v);
        if (k === 'bigFont') d.bigFont = v === '1';
        $$(`[data-seg="${k}"]`, m.el).forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
      }));
    };
    bindIt();
    await new Promise((resolve) => {
      m.el.addEventListener('click', (e) => {
        const v = e.target.closest('[data-v]'); if (!v) return;
        if (v.dataset.v === 'reset') {
          Object.assign(d, { music: 35, sfx: 70, level: 'mix', timer: 60, auto: true, bigFont: false, contrast: false });
          m.el.innerHTML = body(); bindIt(); return;
        }
        if (v.dataset.v === 'save') { Object.assign(S, d); GM.saveSettings(); applyDisplay(); toast('Pengaturan disimpan.', 'good'); }
        m.close(); resolve();
      });
      const esc2 = (e) => { if (e.key === 'Escape') { document.removeEventListener('keydown', esc2); m.close(); resolve(); } };
      document.addEventListener('keydown', esc2);
    });
    paused--;
  }
  function openAbout() {
    const m = openModal(`<div class="modal-body"><h3 class="modal-title">Tentang Monopoli Digit</h3>
      <p>Monopoli Digit adalah permainan papan digital bertema kota-kota Indonesia untuk melatih konversi bilangan biner, oktal, dan heksadesimal.</p>
      <p>Setiap jawaban benar memberi Poin Belajar dan membuka kesempatan membeli properti. Setiap soal dilengkapi pembahasan langkah demi langkah.</p>
      <div class="modal-actions"><button class="btn btn-primary" data-v="ok" data-autofocus>Tutup</button></div></div>`, { cls: 'modal-sm', label: 'Tentang', dismiss: true });
    $('[data-v="ok"]', m.el).addEventListener('click', m.close);
  }

  /* ---------- mulai ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === ' ' && screen === 'game' && !busy && !modalRoot.children.length && document.activeElement === document.body) {
      e.preventDefault(); onRoll();
    }
  });
  go('home');
})();
