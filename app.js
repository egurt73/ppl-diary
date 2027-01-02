/* Дневник PPL — Telegram Mini App (статика + Telegram CloudStorage / localStorage) */
(function () {
  'use strict';

  // Программа v3: два чередующихся цикла A и B (PUSH → PULL → LEGS).
  // warmup — число подводящих (2 — тяжёлые/базовые, 1 — изоляция, 0 — не нужны)
  // perDumbbell — вес 1-й гантели, в тоннаже ×2; perSide — подход на каждую сторону (тоннаж ×2)
  var PROGRAM = {
    PUSH_A: [
      { name: 'Жим в тренажёре', sets: 4, reps: '6–10', anchor: true, warmup: 2 },
      { name: 'Жим гантелей наклонная 30°', sets: 3, reps: '8–10', anchor: true, warmup: 2, perDumbbell: true },
      { name: 'Pec-Deck / кроссовер', sets: 3, reps: '12–15', warmup: 1 },
      { name: 'Жим гантелей сидя с упором спины (80–85°)', sets: 3, reps: '8–10', anchor: true, warmup: 2, perDumbbell: true },
      { name: 'Махи гантелями в стороны', sets: 3, reps: '12–15', warmup: 1, perDumbbell: true },
      { name: 'Разгибания на трицепс канатом', sets: 3, reps: '10–12', warmup: 1 },
      { name: 'Французский жим в кроссовере на диагональной скамье', sets: 3, reps: '10–12', warmup: 1 },
      { name: 'Скручивания на пресс', sets: 3, reps: '15–20', noWeight: true, warmup: 0 }
    ],
    PULL_A: [
      { name: 'Тяга верхнего блока прямыми руками — АКТИВАЦИЯ', sets: 2, reps: '12–15 (RIR 4)', defaultRir: 4, warmup: 0 },
      { name: 'Тяга верхнего блока нейтральным хватом', sets: 4, reps: '8–10', anchor: true, warmup: 2 },
      { name: 'Тяга в тренажёре с упором грудью', sets: 4, reps: '8–10', anchor: true, warmup: 2 },
      { name: 'Тяга гантели одной рукой с упором о скамью', sets: 3, reps: '10–12', anchor: true, warmup: 2 },
      { name: 'Тяга верхнего блока прямыми руками — ДОБИВКА', sets: 2, reps: '12–15', warmup: 1 },
      { name: 'Обратные разведения в Pec-Deck (задняя дельта)', sets: 3, reps: '12–15 (с фев: 4)', warmup: 1 },
      { name: 'Подъём штанги на бицепс', sets: 3, reps: '8–10', anchor: true, warmup: 1 },
      { name: 'Молотки', sets: 3, reps: '10–12', warmup: 1, perDumbbell: true },
      { name: 'Скручивания на пресс', sets: 2, reps: '15–20', noWeight: true, warmup: 0 }
    ],
    LEGS_A: [
      { name: 'Жим ногами', sets: 4, reps: '8–10', anchor: true, warmup: 2 },
      { name: 'Приседания в «Колодце» (приседания с поясом)', sets: 3, reps: '8–12', warmup: 2 },
      { name: 'Разгибания ног сидя', sets: 3, reps: '12–15', anchor: true, warmup: 1 },
      { name: 'Сгибания ног лёжа/сидя', sets: 4, reps: '10–12', anchor: true, warmup: 1 },
      { name: 'Румынская тяга со штангой', sets: 3, reps: '8–12', anchor: true, warmup: 2 },
      { name: 'Разведение + сведение ног (суперсет)', sets: 3, reps: '15+15', warmup: 1 },
      { name: 'Подъёмы на носки стоя', sets: 4, reps: '15–20', warmup: 1 }
    ],
    PUSH_B: [
      { name: 'Жим гантелей на горизонтальной скамье', sets: 4, reps: '8–10', anchor: true, warmup: 2, perDumbbell: true },
      { name: 'Жим на наклонной скамье в Смите (30°)', sets: 3, reps: '8–10', anchor: true, warmup: 2 },
      { name: 'Кроссовер к бёдрам (верхние блоки) / нижнее сведение', sets: 3, reps: '12–15', warmup: 1 },
      { name: 'Жим в тренажёре на плечи (с упором спины)', sets: 3, reps: '8–10', anchor: true, warmup: 2 },
      { name: 'Махи в сторону на блоке (одной рукой)', sets: 3, reps: '12–15', warmup: 1, perSide: true, sideNote: 'на каждую руку' },
      { name: 'Разгибания на трицепс одной рукой с верхнего блока', sets: 3, reps: '10–12', warmup: 1, perSide: true, sideNote: 'на каждую руку' },
      { name: 'Разгибания над головой с канатом', sets: 3, reps: '10–12', warmup: 1 },
      { name: 'Скручивания на пресс', sets: 3, reps: '15–20', noWeight: true, warmup: 0 }
    ],
    PULL_B: [
      { name: 'Тяга верхнего блока прямыми руками — АКТИВАЦИЯ', sets: 2, reps: '12–15 (RIR 4)', defaultRir: 4, warmup: 0 },
      { name: 'Тяга верхнего блока широким хватом к груди', sets: 4, reps: '8–10', anchor: true, warmup: 2 },
      { name: 'Тяга нижнего блока к животу (горизонтальная)', sets: 4, reps: '8–10', anchor: true, warmup: 2 },
      { name: 'Тяга гантели одной рукой с упором о скамью', sets: 3, reps: '10–12', anchor: true, warmup: 2 },
      { name: 'Тяга верхнего блока прямыми руками — ДОБИВКА', sets: 2, reps: '12–15', warmup: 1 },
      { name: 'Разведение гантелей в стороны лёжа лицом вниз на скамье', sets: 3, reps: '12–20', warmup: 1, perDumbbell: true },
      { name: 'Подъём гантелей на бицепс сидя (с супинацией)', sets: 3, reps: '8–10', anchor: true, warmup: 1, perDumbbell: true },
      { name: 'Молотки', sets: 3, reps: '10–12', warmup: 1, perDumbbell: true },
      { name: 'Скручивания на пресс', sets: 2, reps: '15–20', noWeight: true, warmup: 0 }
    ],
    LEGS_B: [
      { name: 'Присед в Смите с прямой спиной', sets: 4, reps: '8–10', anchor: true, warmup: 2 },
      { name: 'Жим ногами одной ногой', sets: 3, reps: '10–12', warmup: 1, perSide: true, sideNote: 'на каждую ногу' },
      { name: 'Румынская тяга со штангой', sets: 3, reps: '8–12', anchor: true, warmup: 2 },
      { name: 'Разгибания ног сидя', sets: 3, reps: '12–15', anchor: true, warmup: 1 },
      { name: 'Сгибания ног лёжа', sets: 4, reps: '10–12', anchor: true, warmup: 1 },
      { name: 'Разведение + сведение ног (суперсет)', sets: 3, reps: '15+15', warmup: 1 },
      { name: 'Подъёмы на носки сидя', sets: 4, reps: '15–20', warmup: 1 }
    ]
  };

  // Порядок чередования цикла: PUSH_A → PULL_A → LEGS_A → PUSH_B → PULL_B → LEGS_B → …
  var DAY_KEYS = ['PUSH_A', 'PULL_A', 'LEGS_A', 'PUSH_B', 'PULL_B', 'LEGS_B'];
  function progKey(day, variant) { return day + '_' + ((variant === 'B') ? 'B' : 'A'); }
  function progOf(day, variant) { return PROGRAM[progKey(day, variant)] || []; }

  var tg = (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : null;
  var HAS_CLOUD = false;
  try { HAS_CLOUD = !!(tg && tg.CloudStorage && typeof tg.CloudStorage.getItem === 'function'); } catch (e) { HAS_CLOUD = false; }

  // Сервер синхронизации (Google Apps Script + Google Таблица). Пусто = синхронизация выключена.
  var SYNC_URL = ''; // ВСТАВЬ_URL_СЕРВЕРА
  var HAS_SYNC = false;
  try { HAS_SYNC = !!(SYNC_URL && tg && tg.initData); } catch (e) { HAS_SYNC = false; }
  var syncState = { status: HAS_SYNC ? 'idle' : 'off', lastOk: null };

  // ------------------- Хранилище -------------------
  var store = {
    get: function (k) {
      if (HAS_CLOUD) {
        return new Promise(function (res) {
          try { tg.CloudStorage.getItem(k, function (err, val) { res(err || val == null ? null : val); }); }
          catch (e) { res(null); }
        });
      }
      try { return Promise.resolve(localStorage.getItem('ppl_' + k)); } catch (e) { return Promise.resolve(null); }
    },
    set: function (k, v) {
      if (HAS_CLOUD) {
        return new Promise(function (res) {
          try { tg.CloudStorage.setItem(k, String(v), function (err) { res(!err); }); }
          catch (e) { res(false); }
        });
      }
      try { localStorage.setItem('ppl_' + k, String(v)); } catch (e) {}
      return Promise.resolve(true);
    },
    del: function (k) {
      if (HAS_CLOUD) {
        return new Promise(function (res) {
          try { tg.CloudStorage.removeItem(k, function () { res(true); }); }
          catch (e) { res(false); }
        });
      }
      try { localStorage.removeItem('ppl_' + k); } catch (e) {}
      return Promise.resolve(true);
    },
    keys: function () {
      if (HAS_CLOUD) {
        return new Promise(function (res) {
          try { tg.CloudStorage.getKeys(function (err, keys) { res(err || !keys ? [] : keys); }); }
          catch (e) { res([]); }
        });
      }
      var out = [];
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf('ppl_') === 0) out.push(k.slice(4));
        }
      } catch (e) {}
      return Promise.resolve(out);
    }
  };

  // ------------------- Синхронизация с сервером -------------------

  function syncPull() {
    if (!HAS_SYNC) return Promise.resolve(false);
    var url = SYNC_URL + '?action=pull&initData=' + encodeURIComponent(tg.initData) + '&t=' + Date.now();
    return fetch(url, { method: 'GET' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) throw new Error('pull failed');
        var map = j.data || {};
        var sessions = [];
        Object.keys(map).forEach(function (k) {
          if (k === 'active') return;
          try { var s = JSON.parse(map[k]); s.key = k; sessions.push(s); } catch (e) {}
        });
        sessions.sort(function (a, b) { return a.key < b.key ? 1 : -1; });
        state.sessions = sessions;
        var act = null;
        if (map.active) { try { act = JSON.parse(map.active); } catch (e) {} }
        state.active = act || null;
        state.editing = null;
        syncState.status = 'ok';
        syncState.lastOk = Date.now();
        return cacheSnapshot().then(function () { return true; });
      })
      .catch(function () { syncState.status = 'error'; return false; });
  }

  // Кладём серверный снимок в локальный/телеграм-кэш, чтобы работало офлайн (без вызова push)
  async function cacheSnapshot() {
    for (var i = 0; i < state.sessions.length; i++) {
      var s = state.sessions[i];
      await store.set(s.key, JSON.stringify({ day: s.day, date: s.date, sets: s.sets || [] }));
    }
    if (state.active) await store.set('active', JSON.stringify(state.active));
    else await store.del('active');
  }

  var pushTimer = null;
  function pushSoon() {
    if (!HAS_SYNC) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      pushTimer = null;
      var payload = {
        action: 'push',
        initData: tg.initData,
        data: {
          sessions: state.sessions.map(function (s) {
            return { key: s.key, day: s.day, variant: (s.variant === 'B' ? 'B' : 'A'), date: s.date, sets: s.sets || [] };
          }),
          active: state.active || null
        }
      };
      fetch(SYNC_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j && j.ok) { syncState.status = 'ok'; syncState.lastOk = Date.now(); }
          else syncState.status = 'error';
          updateBadge();
        })
        .catch(function () { syncState.status = 'error'; updateBadge(); });
    }, 400);
  }

  function updateBadge() {
    var b = $('mode-badge');
    if (!b) return;
    b.hidden = false;
    if (HAS_SYNC) {
      b.textContent = syncState.status === 'error' ? '☁️ сервер ⚠️' : '☁️ сервер';
      b.title = 'Данные синхронизируются с сервером (Google Таблица)';
    } else if (HAS_CLOUD) {
      b.textContent = '☁️ Telegram';
      b.title = 'Данные сохраняются в Telegram CloudStorage';
    } else {
      b.textContent = '💾 локально';
      b.title = 'Сервер и CloudStorage недоступны — данные только в этом браузере';
    }
  }

  // ------------------- Состояние -------------------
  var state = {
    tab: 'workout',
    active: null,
    sessions: [],
    expanded: null,
    editing: null,
    confirmDelete: null,
    exportOpen: false,
    viewEx: null,
    selVariant: null,
    trash: [],
    trashOpen: false,
    confirmPurge: null
  };
  var DEFAULT_RIR = 1;
  var rirSel = DEFAULT_RIR;

  // ------------------- Утилиты -------------------
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function fmtNum(x) { return (Math.round(Number(x) * 10) / 10).toString().replace('.', ','); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function ddmm(ts) { var d = new Date(ts); return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1); }
  function dateTime(ts) { var d = new Date(ts); return ddmm(ts) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }
  function sessionKey(ts) {
    var d = new Date(ts);
    return 'k_' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + pad2(d.getHours()) + pad2(d.getMinutes()) + pad2(d.getSeconds());
  }
  function toast(text) {
    var el = $('toast');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }
  function exMult(ex) { return (ex && (ex.perDumbbell || ex.perSide)) ? 2 : 1; }
  function factorByName(name) {
    for (var d in PROGRAM) {
      var list = PROGRAM[d] || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].name === name) return exMult(list[i]);
      }
    }
    return 1;
  }
  function totals(sets) {
    var tonnage = 0;
    sets.forEach(function (s) {
      var m = Number(s.mult) || factorByName(s.name) || 1;
      tonnage += (Number(s.w) || 0) * (Number(s.r) || 0) * m;
    });
    return { n: sets.length, tonnage: tonnage };
  }

  // ---------- Подсказка «пора повысить вес» (двойная прогрессия, якорные) ----------
  function parseRange(reps) {
    var m = /^(\d+)\s*[–\-]\s*(\d+)/.exec(String(reps || ''));
    return m ? { low: +m[1], high: +m[2] } : null;
  }
  function stepForEx(name) {
    if (name.indexOf('Жим ногами') === 0) return 10;
    if (name.indexOf('Разгибания ног') === 0) return 5;
    if (name.indexOf('Тяга гантели') === 0) return 2;
    return 2.5;
  }

  // ---------- Разминочные (подводящие) подходы ----------
  function roundToStep(x, step) { return Math.max(step, Math.round(x / step) * step); }
  function warmupHints(ex, workW) {
    if (!ex || !ex.warmup || !(workW > 0)) return [];
    if (ex.warmup >= 2) {
      return [
        { w: roundToStep(workW * 0.5, 2.5), r: 10 },
        { w: roundToStep(workW * 0.75, 2.5), r: 6 }
      ];
    }
    return [{ w: roundToStep(workW * 0.6, 2.5), r: 10 }];
  }

  function warmupBlockHtml(ex, workW) {
    if (!ex || !ex.warmup) return '';
    if (!(workW > 0)) {
      return ex.warmup >= 2
        ? '🔥 <b>Разминка:</b> введи рабочий вес — рассчитаю 2 подводящих (50%×10 → 75%×6).'
        : '🔥 <b>Разминка:</b> введи рабочий вес — рассчитаю 1 подводящий (60%×10).';
    }
    var wu = warmupHints(ex, workW);
    if (!wu.length) return '';
    var wuText = wu.map(function (x) { return '<b>' + fmtNum(x.w) + ' кг × ' + x.r + '</b>'; }).join(' → ');
    return '🔥 Разминка перед рабочим весом ' + fmtNum(workW) + ' кг' + (ex.perDumbbell ? ' (1-й гантели)' : '') + ': ' + wuText +
      ' — не в отказ, в дневник не записывается.';
  }
  function weightHint(day, exIdx) {
    var ex = (PROGRAM[day] || [])[exIdx];
    if (!ex || !ex.anchor) return null;
    var rng = parseRange(ex.reps);
    if (!rng) return null;
    var last = null;
    for (var i = 0; i < state.sessions.length; i++) {
      var s = state.sessions[i];
      var sets = (s.sets || []).filter(function (x) { return x.name === ex.name; });
      if (sets.length) { last = { date: s.date, sets: sets }; break; } // sessions отсортированы от новых к старым
    }
    if (!last || last.sets.length < ex.sets) return null;
    for (var j = 0; j < last.sets.length; j++) {
      if (last.sets[j].r < rng.high) return null; // не все подходы на верхней границе
      if (last.sets[j].rir < 1) return null;      // был отказ (RIR 0)
    }
    var w = 0;
    last.sets.forEach(function (x) { if (x.w > w) w = x.w; });
    var step = stepForEx(ex.name);
    return { weight: w, next: w + step, step: step, high: rng.high, sets: last.sets.length, date: last.date };
  }

  // ------------------- Логика тренировки -------------------
  function exCount(active, exIdx) {
    return active.sets.filter(function (s) { return s.ex === exIdx; }).length;
  }
  function currentEx(active) {
    var list = progOf(active.day, active.variant);
    if (!list) return -1;
    for (var i = 0; i < list.length; i++) {
      if (active.skipped.indexOf(i) >= 0) continue;
      if (exCount(active, i) < list[i].sets) return i;
    }
    return -1;
  }
  function totalSetsForActive(active) {
    var list = progOf(active.day, active.variant);
    var total = 0;
    list.forEach(function (e, i) {
      if (active.skipped.indexOf(i) < 0) total += e.sets;
    });
    return total;
  }
  function lastWeightFor(exIdx) {
    var a = state.active;
    if (a) {
      for (var i = a.sets.length - 1; i >= 0; i--) {
        if (a.sets[i].ex === exIdx && a.sets[i].w > 0) return a.sets[i].w;
      }
    }
    var name = progOf(a.day, a.variant)[exIdx].name;
    for (var s = 0; s < state.sessions.length; s++) {
      var sets = state.sessions[s].sets || [];
      for (var j = sets.length - 1; j >= 0; j--) {
        if (sets[j].name === name && sets[j].w > 0) return sets[j].w;
      }
    }
    return null;
  }
  function defaultRirFor(ex) {
    // По умолчанию RIR 1; у отдельных упражнений может быть свой (например, активация — 4)
    return (ex && typeof ex.defaultRir === 'number') ? ex.defaultRir : DEFAULT_RIR;
  }

  async function saveActive() {
    var ok = state.active ? await store.set('active', JSON.stringify(state.active)) : await store.del('active');
    pushSoon();
    return ok;
  }

  function setLabel(ex, s) {
    if (ex && ex.noWeight) return s.r + ' повт · RIR' + s.rir;
    return fmtNum(s.w) + ' × ' + s.r + ' · RIR ' + s.rir;
  }

  async function startWorkout(day, variant) {
    var v = (variant === 'B') ? 'B' : 'A';
    if (!PROGRAM[progKey(day, v)]) return;
    state.active = { day: day, variant: v, startedAt: Date.now(), sets: [], skipped: [] };
    state.selVariant = null;
    state.editing = null;
    state.viewEx = null;
    lastExShown = null;
    rirSel = DEFAULT_RIR;
    await saveActive();
    state.tab = 'workout';
    render();
  }

  var logBusy = false;
  async function logSet() {
    if (logBusy) return; // защита от двойного нажатия/двойной отправки
    if (!state.active) return;
    var a = state.active;
    var editing = (state.editing != null && a.sets[state.editing]) ? state.editing : null;
    var exIdx = editing != null ? a.sets[editing].ex : currentEx(a);
    if (exIdx < 0) { toast('Все упражнения выполнены'); return; }
    var ex = progOf(a.day, a.variant)[exIdx];
    var noW = !!ex.noWeight;

    var rEl = $('in-r');
    var r = parseInt(String((rEl && rEl.value) || ''), 10);
    var w = 0;
    if (!noW) {
      var wEl = $('in-w');
      w = parseFloat(String((wEl && wEl.value) || '').replace(',', '.'));
      if (!(w > 0 && w <= 2000)) { toast(ex.perDumbbell ? 'Введи вес 1-й гантели, кг' : 'Введи вес, кг'); return; }
    }
    if (!(r >= 1 && r <= 200)) { toast('Введи повторы'); return; }
    var rir = rirSel;

    logBusy = true;
    try {
      if (editing != null) {
        var s = a.sets[editing];
        s.w = w; s.r = r; s.rir = rir;
        state.editing = null;
        render(); // окно обновляем сразу, не дожидаясь сохранения
        var okSaved = await saveActive();
        toast((okSaved ? '✓ Исправлено: ' : '⚠️ Не сохранилось в облако: ') + setLabel(ex, s));
        return;
      }

      a.sets.push({ ex: exIdx, w: w, r: r, rir: rir });
      state.viewEx = null;
      var allDone = (currentEx(a) === -1);
      render(); // мгновенное обновление UI
      var saved = await saveActive();
      if (allDone) {
        toast('Все подходы записаны — проверь и нажми «Завершить тренировку»');
      } else {
        toast((saved ? '✓ ' : '⚠️ Нет связи с облаком · ') + setLabel(ex, a.sets[a.sets.length - 1]));
      }
    } finally {
      logBusy = false;
    }
  }

  async function skipExercise() {
    if (!state.active) return;
    var exIdx = currentEx(state.active);
    if (exIdx < 0) return;
    if (state.active.skipped.indexOf(exIdx) < 0) state.active.skipped.push(exIdx);
    state.viewEx = null;
    render();
    await saveActive();
  }

  var finishBusy = false;
  function uniqueKey(base) {
    var key = base, n = 1;
    while (state.sessions.some(function (s) { return s.key === key; })) {
      key = base + '_' + (++n);
    }
    return key;
  }

  async function finishActive(silent) {
    if (finishBusy) return; // защита от повторного завершения (двойной тап / сбои сети)
    var a = state.active;
    if (!a) return;
    finishBusy = true;
    try {
      var v = (a.variant === 'B') ? 'B' : 'A';
      var list = progOf(a.day, v);
      var sets = a.sets.map(function (s) {
        var exo = list[s.ex];
        return {
          name: exo ? exo.name : ('Упражнение ' + (s.ex + 1)),
          w: s.w, r: s.r, rir: s.rir,
          mult: exMult(exo)
        };
      });
      var ts = a.startedAt || Date.now();
      var rec = { day: a.day, variant: v, date: ts, sets: sets };
      var key = uniqueKey(sessionKey(ts)); // уникальный ключ — не перезаписывает/не дублирует чужую запись
      var savedOk = await store.set(key, JSON.stringify(rec));
      rec.key = key;
      state.sessions.unshift(rec);
      state.active = null;
      state.selVariant = null;
      state.editing = null;
      state.viewEx = null;
      lastExShown = null;
      await saveActive();
      if (!silent) {
        var t = totals(sets);
        toast((savedOk ? 'Тренировка сохранена: ' : '⚠️ Не сохранилось в облако: ') + t.n + ' подходов, ' + Math.round(t.tonnage) + ' кг');
      }
    } finally {
      finishBusy = false;
    }
  }

  // ------------------- Загрузка -------------------
  async function loadAll() {
    var actRaw = await store.get('active');
    if (actRaw) {
      try {
        var a = JSON.parse(actRaw);
        if (a && a.day && Array.isArray(a.sets)) {
          if (!Array.isArray(a.skipped)) a.skipped = [];
          if (a.variant !== 'B') a.variant = 'A';
          state.active = a;
        }
      } catch (e) { state.active = null; }
    }
    var keys = (await store.keys()).filter(function (k) { return k.indexOf('k_') === 0; }).sort().reverse();
    var list = [];
    for (var i = 0; i < keys.length; i++) {
      var v = await store.get(keys[i]);
      if (!v) continue;
      try {
        var s = JSON.parse(v);
        s.key = keys[i];
        if (s && s.day && Array.isArray(s.sets)) {
          if (s.variant !== 'B') s.variant = 'A'; // старые записи (до v3) — это цикл A
          list.push(s);
        }
      } catch (e) {}
    }
    state.sessions = list;

    // Корзина удалённых тренировок
    var trashRaw = await store.get('trash');
    var trash = [];
    if (trashRaw) {
      try { trash = JSON.parse(trashRaw) || []; } catch (e) { trash = []; }
    }
    state.trash = Array.isArray(trash) ? trash : [];
  }

  // ------------------- Сводка -------------------
  function computeStats() {
    var asc = state.sessions.slice().sort(function (a, b) { return a.date - b.date; });
    var stat = {};
    asc.forEach(function (s) {
      (s.sets || []).forEach(function (st) {
        if (!(Number(st.w) > 0)) return;
        if (!stat[st.name]) {
          stat[st.name] = { best: st.w, bestDate: s.date, first: st.w, count: 0 };
        }
        var o = stat[st.name];
        o.count++;
        if (st.w > o.best) { o.best = st.w; o.bestDate = s.date; }
      });
    });
    return stat;
  }

  // ------------------- Рендер -------------------
  function render() {
    document.querySelectorAll('.tab').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-tab') === state.tab);
    });
    updateBadge();
    var view = $('view');
    if (state.tab === 'stats') view.innerHTML = renderStats();
    else view.innerHTML = renderWorkout();
  }

  var CYCLE = ['PUSH', 'PULL', 'LEGS'];
  var lastExShown = null; // для анимации при смене упражнения
  var lastRenderEx = null; // упражнение, карточка которого сейчас отрисована (для live-пересчёта разминки)

  // Следующая тренировка по циклу A/B: PUSH_A → PULL_A → LEGS_A → PUSH_B → PULL_B → LEGS_B → …
  function nextWorkout() {
    if (!state.sessions.length) return { day: 'PUSH', variant: 'A' };
    var last = state.sessions.slice().sort(function (a, b) { return (b.date || 0) - (a.date || 0); })[0];
    var v = (last.variant === 'B') ? 'B' : 'A';
    var key = progKey(last.day, v);
    var i = DAY_KEYS.indexOf(key);
    if (i < 0) return { day: 'PUSH', variant: 'A' };
    var nk = DAY_KEYS[(i + 1) % DAY_KEYS.length];
    return { day: nk.slice(0, nk.indexOf('_')), variant: nk.slice(nk.indexOf('_') + 1) };
  }

  function renderWorkout() {
    if (!state.active) {
      var nw = nextWorkout();
      var selV = state.selVariant || nw.variant; // какой цикл показать в списке (по умолчанию — следующий по плану)
      var html = '<div class="section-title">Выбери день · цикл ' + CYCLE.join(' → ') + '</div>' +
        '<div class="seg-toggle">' +
        '<button class="seg-btn' + (selV === 'A' ? ' sel' : '') + '" data-action="set-variant" data-variant="A">Цикл A</button>' +
        '<button class="seg-btn' + (selV === 'B' ? ' sel' : '') + '" data-action="set-variant" data-variant="B">Цикл B</button>' +
        '</div>' +
        '<div class="muted" style="margin:0 4px 10px">Следующая по циклу: <b>' + nw.day + ' · цикл ' + nw.variant + '</b>' +
        (selV !== nw.variant ? ' — переключи цикл' : '') + '</div>';
      ['PUSH', 'PULL', 'LEGS'].forEach(function (day) {
        var list = progOf(day, selV);
        var sets = list.reduce(function (acc, e) { return acc + e.sets; }, 0);
        var isNext = (day === nw.day && selV === nw.variant);
        html += '<div class="card day-card' + (isNext ? ' next' : '') + '" data-day-card="' + day + '">' +
          '<div><div class="ex-name">' + day + (isNext ? ' <span class="next-badge">следующая</span>' : '') + '</div>' +
          '<div class="muted">' + list.length + ' упражнений · ' + sets + ' подходов</div></div>' +
          '<button class="btn" data-action="start" data-day="' + day + '" data-variant="' + selV + '">Начать</button>' +
          '</div>';
      });
      // История тренировок — на первой вкладке, под списком дней
      html += renderHistory();
      return html;
    }

    var a = state.active;
    var av = (a.variant === 'B') ? 'B' : 'A';
    var list = progOf(a.day, av);
    var total = totalSetsForActive(a);
    var done = a.sets.length;
    var exIdx = currentEx(a);
    var viewIdx = (state.viewEx != null && state.viewEx >= 0 && state.viewEx < list.length) ? state.viewEx : exIdx;
    var viewingOther = (viewIdx !== exIdx);
    var palette = ['#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6', '#f97316', '#84cc16'];

    // Таймлайн: сегмент на упражнение; тап по сегменту — открыть упражнение для просмотра/правки
    var tl = '<div class="timeline">';
    list.forEach(function (e, i) {
      var cnt = exCount(a, i);
      var isSkipped = a.skipped.indexOf(i) >= 0;
      var col = palette[i % palette.length];
      var segCls = 'tl-seg' + (isSkipped ? ' skipped' : '') + (i === viewIdx ? ' viewed' : '');
      tl += '<div class="' + segCls + '" style="--seg-color:' + col + ';flex-grow:' + e.sets + '" data-action="view-ex" data-ex="' + i + '">';
      for (var s = 0; s < e.sets; s++) {
        var cls = 'tl-cell';
        if (s < cnt) cls += ' done';
        else if (i === exIdx && s === cnt) cls += ' cur';
        tl += '<span class="' + cls + '"></span>';
      }
      tl += '</div>';
    });
    tl += '</div>';

    var html = '<div class="card">' +
      '<div class="ex-head"><span class="ex-name">' + a.day + ' · цикл ' + av + '</span>' +
      '<span class="ex-meta">' + dateTime(a.startedAt || Date.now()) + '</span></div>' +
      tl +
      '<div class="muted">Подходов выполнено: ' + done + ' из ' + total +
      ' · упражнение ' + (exIdx >= 0 ? (exIdx + 1) : list.length) + ' из ' + list.length + '</div>' +
      '</div>';

    if (exIdx < 0 && !viewingOther) {
      html += '<div class="card"><h2>Все упражнения выполнены</h2>' +
        '<div class="muted" style="margin-bottom:10px">Можно тапнуть по сегменту таймлайна и исправить подход.</div>' +
        '<button class="btn" data-action="finish">Завершить тренировку</button></div>';
      return html;
    }

    var showIdx = viewingOther ? viewIdx : exIdx;
    var ex = list[showIdx];
    var noW = !!ex.noWeight;
    var exSets = [];
    a.sets.forEach(function (s, idx) { if (s.ex === showIdx) exSets.push({ s: s, idx: idx }); });

    var editingIdx = (state.editing != null && a.sets[state.editing] && a.sets[state.editing].ex === showIdx) ? state.editing : null;
    var editSet = editingIdx != null ? a.sets[editingIdx] : null;

    var prevW = editSet ? editSet.w : lastWeightFor(showIdx);
    var prevR = editSet ? editSet.r : '';
    rirSel = editSet ? editSet.rir : defaultRirFor(ex);
    var hint = weightHint(progKey(a.day, av), showIdx);

    var exColor = palette[showIdx % palette.length];
    var exEnter = (lastExShown !== showIdx);
    lastExShown = showIdx;
    html += '<div class="card ex-card' + (exEnter ? ' ex-enter' : '') + '" id="ex-card" style="--ex-color:' + exColor + '">' +
      '<div class="ex-head"><span class="ex-name" style="color:' + exColor + '">' + esc(ex.name) + '</span>' +
      '<span class="ex-col">' + (showIdx + 1) + '/' + list.length + '</span></div>' +
      '<div class="muted">Цель: ' + ex.sets + '×' + esc(ex.reps) + (noW ? ' · без веса' : '') + (ex.perDumbbell ? ' · вес 1-й гантели (в тоннаже ×2)' : '') + (ex.sideNote ? ' · ' + esc(ex.sideNote) + ' (в тоннаже ×2)' : '') + '</div>' +
      '<div class="dots">';
    for (var i = 0; i < ex.sets; i++) {
      html += '<span class="dot' + (i < exSets.length ? ' done' : '') + '"></span>';
    }
    html += '</div>';
    if (exSets.length) {
      html += '<div class="chips">';
      exSets.forEach(function (o) {
        var s = o.s;
        var label = noW ? (s.r + ' повт · RIR' + s.rir) : (fmtNum(s.w) + '×' + s.r + ' RIR' + s.rir);
        html += '<button class="chip chip-btn' + (editingIdx === o.idx ? ' sel' : '') + '" data-action="edit" data-idx="' + o.idx + '">' + label + ' ✎</button>';
      });
      html += '</div>';
    } else {
      html += '<div class="muted" style="margin:8px 0">Подходов пока нет</div>';
    }

    if (viewingOther && !editSet) {
      html += '<div class="muted" style="margin:6px 0">Просмотр другого упражнения. Тапни по чипу подхода, чтобы исправить или удалить его.</div>' +
        '<div class="actions"><button class="btn secondary" data-action="view-current">' +
        (exIdx >= 0 ? '← К текущему упражнению' : '← Назад') + '</button></div></div>';
      return html;
    }

    if (editSet) {
      html += '<div style="margin:6px 0;font-size:13px;color:var(--accent)">✎ Редактирование подхода — исправь значения и нажми «Сохранить»</div>';
    }

    if (hint) {
      html += '<div class="hint">💡 <b>Пора повысить вес.</b> Прошлый раз (' + ddmm(hint.date) + '): ' + hint.sets + '×' + hint.high +
        ' на RIR ≥1. Следующий шаг: <b>' + fmtNum(hint.weight) + ' → ' + fmtNum(hint.next) + ' кг</b> (+' + fmtNum(hint.step) +
        '). После прибавки снова начни с нижней границы диапазона.</div>';
    }

    lastRenderEx = ex;
    // Разминка показывается только перед ПЕРВЫМ подходом упражнения (пока не записан ни один подход)
    if (!editSet && !viewingOther && ex.warmup && exSets.length === 0) {
      html += '<div class="warmup" id="warmup-box">' + warmupBlockHtml(ex, prevW > 0 ? prevW : 0) + '</div>';
    }

    html += '<div class="row tight">' +
      (noW ? '' :
        '<label class="field">' + (ex.perDumbbell ? 'Вес 1-й гантели, кг' : 'Вес, кг') +
        '<input id="in-w" type="text" inputmode="decimal" autocomplete="off" placeholder="вес" value="' + (prevW != null ? fmtNum(prevW).replace(',', '.') : '') + '"></label>') +
      '<label class="field">Повторы' +
      '<input id="in-r" type="number" inputmode="numeric" step="1" min="1" placeholder="' + esc(String(ex.reps).split(/[–\-+ ]/)[0] || '') + '" value="' + (prevR !== '' ? prevR : '') + '"></label>' +
      '</div>' +
      '<div class="muted" style="margin-top:10px">RIR — сколько повторов осталось в запасе (0 = отказ, 4 = легко)</div>' +
      '<div class="rir-row">';
    for (var rr = 0; rr <= 4; rr++) {
      html += '<button class="rir-btn' + (rr === rirSel ? ' sel' : '') + '" data-action="rir" data-rir="' + rr + '">' + rr + '</button>';
    }
    html += '</div>' +
      '<div class="actions">' +
      '<button class="btn" data-action="log">' + (editSet ? '✓ Сохранить изменения' : '✓ Записать подход') + '</button>' +
      (editSet
        ? '<div class="row tight">' +
          '<button class="btn secondary small" data-action="cancel-edit">Отмена</button>' +
          '<button class="btn secondary small" data-action="delete-edit">🗑 Удалить подход</button>' +
          '</div>'
        : '<div class="row tight">' +
          '<button class="btn secondary small" data-action="skip">⏭ Пропустить</button>' +
          '<button class="btn secondary small" data-action="finish">Завершить</button>' +
          '</div>') +
      '</div></div>';

    return html;
  }

  function renderHistory() {
    var html = '<div class="section-title hist-title">История тренировок' +
      (state.sessions.length ? ' (' + state.sessions.length + ')' : '') + '</div>';
    if (!state.sessions.length) {
      html += '<div class="card"><div class="muted">Тренировок пока нет. Выбери день выше и нажми «Начать».</div></div>';
      html += renderTrash();
      return html;
    }
    html += '<div class="card">';
    state.sessions.forEach(function (s) {
      var t = totals(s.sets || []);
      var open = state.expanded === s.key;
      var confirmDel = state.confirmDelete === s.key;
      html += '<div class="list-item" data-action="toggle" data-key="' + esc(s.key) + '">' +
        '<div><div class="ex-name">' + s.day + '</div>' +
        '<div class="muted">' + dateTime(s.date) + ' · цикл ' + (s.variant === 'B' ? 'B' : 'A') + ' · ' + t.n + ' подходов · ' + Math.round(t.tonnage) + ' кг</div></div>' +
        '<div class="hist-right"><span class="muted">' + (open ? '▲' : '▼') + '</span>' +
        '<button class="del-btn' + (confirmDel ? ' confirm' : '') + '" data-action="delete-session" data-key="' + esc(s.key) + '">' +
        (confirmDel ? '🗑 Точно?' : '🗑') + '</button></div></div>';
      if (open) {
        var groups = [];
        (s.sets || []).forEach(function (st) {
          var g = groups.filter(function (x) { return x.name === st.name; })[0];
          if (!g) { g = { name: st.name, sets: [] }; groups.push(g); }
          g.sets.push(st);
        });
        html += '<div style="padding:4px 0 10px">';
        groups.forEach(function (g) {
          html += '<div style="margin:6px 0"><div class="muted">' + esc(g.name) + '</div><div class="chips">';
          g.sets.forEach(function (st) {
            html += '<span class="chip">' + (Number(st.w) > 0 ? fmtNum(st.w) + '×' + st.r : st.r + ' повт') + ' RIR' + st.rir + '</span>';
          });
          html += '</div></div>';
        });
        html += '</div>';
      }
    });
    html += '</div>';
    html += renderTrash();
    return html;
  }

  function renderTrash() {
    var trash = state.trash || [];
    if (!trash.length) return '';
    var open = !!state.trashOpen;
    var html = '<div class="trash-zone">' +
      '<button class="trash-head" data-action="trash-toggle">🗑 Корзина (' + trash.length + ') ' + (open ? '▲' : '▼') + '</button>';
    if (!open) return html + '</div>';
    html += '<div class="trash-body">' +
      '<div class="trash-note">Удалённые тренировки. В историю и сводку не входят. Вернуть — кнопкой «↩ Восстановить».</div>';
    trash.forEach(function (tr, i) {
      var tt = totals(tr.sets || []);
      var confirmP = state.confirmPurge === i;
      html += '<div class="trash-item">' +
        '<div><div class="trash-name">' + tr.day + ' · цикл ' + (tr.variant === 'B' ? 'B' : 'A') + ' · ' + dateTime(tr.date) + '</div>' +
        '<div class="trash-meta">' + tt.n + ' подходов · ' + Math.round(tt.tonnage) + ' кг</div></div>' +
        '<div class="hist-right">' +
        '<button class="trash-restore" data-action="trash-restore" data-idx="' + i + '">↩ Восстановить</button>' +
        '<button class="trash-purge' + (confirmP ? ' confirm' : '') + '" data-action="trash-purge" data-idx="' + i + '">' + (confirmP ? 'Точно?' : '✕') + '</button>' +
        '</div></div>';
    });
    var confirmAll = state.confirmPurge === 'all';
    html += '<div style="margin-top:10px"><button class="trash-clear' + (confirmAll ? ' confirm' : '') + '" data-action="trash-clear">' +
      (confirmAll ? 'Точно очистить корзину?' : 'Очистить корзину') + '</button></div></div></div>';
    return html;
  }

  function storageLine() {
    if (HAS_SYNC) {
      if (syncState.status === 'error') return '☁️ Сервер синхронизации (⚠️ последняя отправка не удалась)';
      if (syncState.lastOk) return '☁️ Сервер синхронизации (Google Таблица) · обновлено ' + dateTime(syncState.lastOk);
      return '☁️ Сервер синхронизации (Google Таблица)';
    }
    return HAS_CLOUD ? '☁️ Telegram CloudStorage' : '💾 локально в этом браузере';
  }

  function renderStats() {
    var stat = computeStats();
    var html = '';
    if (!state.sessions.length) {
      return '<div class="card"><h2>Сводка</h2><div class="muted">Пока нет записанных тренировок.</div></div>';
    }
    html += '<div class="section-title">Якорные упражнения (★) — лучший вес и прибавка</div><div class="card">';
    var seenAnchor = {};
    DAY_KEYS.forEach(function (key) {
      (PROGRAM[key] || []).forEach(function (e, idx) {
        if (!e.anchor || seenAnchor[e.name]) return;
        seenAnchor[e.name] = true;
        var s = stat[e.name];
        if (!s) return;
        var delta = s.best - s.first;
        var hint = weightHint(key, idx);
        var dayLabel = key.replace('_', '-');
        html += '<div class="stat-row"><span class="name"><span class="anchor-star">★</span>' + esc(e.name) +
          ' <span class="muted" style="font-size:11px">' + dayLabel + '</span>' +
          (hint ? ' <span class="hint-badge">пора ↑ ' + fmtNum(hint.next) + ' кг</span>' : '') + '</span>' +
          '<span class="num">' + fmtNum(s.best) + ' кг</span>' +
          '<span class="delta' + (delta > 0 ? '' : ' none') + '">' + (delta > 0 ? '+' + fmtNum(delta) : (delta < 0 ? fmtNum(delta) : '—')) + '</span></div>';
      });
    });
    html += '</div>';

    html += '<div class="section-title">Остальные упражнения — лучший вес</div><div class="card">';
    var others = Object.keys(stat).filter(function (n) {
      var isAnchor = false;
      DAY_KEYS.forEach(function (key) { (PROGRAM[key] || []).forEach(function (e) { if (e.name === n && e.anchor) isAnchor = true; }); });
      return !isAnchor;
    }).sort(function (a, b) { return a.localeCompare(b, 'ru'); });
    if (!others.length) html += '<div class="muted">Пока нет данных</div>';
    others.forEach(function (n) {
      var s = stat[n];
      html += '<div class="stat-row"><span class="name">' + esc(n) + '</span><span class="num">' + fmtNum(s.best) + ' кг</span></div>';
    });
    html += '</div>';

    html += '<div class="card"><div class="row tight">' +
      '<button class="btn secondary small" data-action="export">Экспорт JSON</button>' +
      '<button class="btn secondary small" data-action="import">Импорт JSON</button>' +
      '<button class="btn secondary small" data-action="reload">🔄 Обновить</button>' +
      '</div>';
    if (state.exportOpen) {
      html += '<div class="export-box">' +
        '<div class="muted" style="margin:8px 0 6px">Резервная копия — файл <b>' + exportFileName() + '</b> (' +
        state.sessions.length + ' трен.' + (state.active ? ' + активная' : '') + ').</div>' +
        '<textarea id="export-text" readonly rows="6">' + esc(buildExportJson()) + '</textarea>' +
        '<div class="row tight" style="margin-top:8px">' +
        '<button class="btn small" data-action="export-copy">📋 Скопировать JSON</button>' +
        '<button class="btn secondary small" data-action="export-download">⬇️ Скачать файл</button>' +
        '</div>' +
        '<div class="muted" style="margin-top:8px">Если скачивание не открылось — файл обычно в папке <b>«Загрузки» (Downloads)</b> телефона. ' +
        'Надёжнее: «Скопировать JSON» → вставить в «Избранное» в Telegram или в заметки. Восстановление — кнопкой «Импорт JSON».</div>' +
        '</div>';
    }
    html += '' +
      '<div class="muted" style="margin-top:8px">Хранилище: ' + storageLine() +
      ' · тренировок: ' + state.sessions.length + '</div>' +
      '<div class="muted" style="margin-top:4px">' + (HAS_SYNC
        ? 'Данные хранятся на сервере (Google Таблица) и одинаковы на всех устройствах, где приложение открыто под твоим Telegram-аккаунтом.'
        : 'На хостинге данные не хранятся — только файлы приложения. Записи идут в облако Telegram, привязанное к твоему аккаунту.') + '</div></div>';

    return html;
  }

  async function saveTrash() {
    try { await store.set('trash', JSON.stringify(state.trash || [])); } catch (e) {}
  }

  async function deleteSession(key) {
    var idx = -1;
    for (var i = 0; i < state.sessions.length; i++) if (state.sessions[i].key === key) { idx = i; break; }
    if (idx >= 0) {
      var s = state.sessions[idx];
      state.trash.unshift({ key: s.key, day: s.day, variant: (s.variant === 'B' ? 'B' : 'A'), date: s.date, sets: s.sets || [] });
      state.sessions.splice(idx, 1); // удаляем только одну запись (а не все с тем же ключом)
    }
    state.expanded = null;
    state.confirmDelete = null;
    await store.del(key);
    await saveTrash();
    pushSoon();
    render();
    toast('Тренировка перемещена в корзину');
  }

  async function restoreFromTrash(idx) {
    var item = (state.trash || [])[idx];
    if (!item) return;
    var key = uniqueKey(item.key || ('k_' + item.date));
    var rec = { day: item.day, variant: (item.variant === 'B' ? 'B' : 'A'), date: item.date, sets: item.sets || [], key: key };
    await store.set(key, JSON.stringify({ day: rec.day, variant: rec.variant, date: rec.date, sets: rec.sets }));
    state.sessions.push(rec);
    state.sessions.sort(function (a, b) { return (b.date || 0) - (a.date || 0); });
    state.trash.splice(idx, 1);
    state.confirmPurge = null;
    if (!state.trash.length) state.trashOpen = false;
    await saveTrash();
    pushSoon();
    render();
    toast('Тренировка восстановлена из корзины');
  }

  async function purgeTrash(idx) {
    if (!state.trash) return;
    if (idx == null) { state.trash = []; toast('Корзина очищена'); }
    else { state.trash.splice(idx, 1); toast('Удалено навсегда'); }
    state.confirmPurge = null;
    if (!state.trash.length) state.trashOpen = false;
    await saveTrash();
    render();
  }

  // ------------------- Экспорт / импорт -------------------
  function buildExportJson() {
    var data = {
      v: 1,
      exportedAt: new Date().toISOString(),
      sessions: state.sessions.map(function (s) { return { day: s.day, variant: (s.variant === 'B' ? 'B' : 'A'), date: s.date, sets: s.sets }; }),
      active: state.active
    };
    return JSON.stringify(data);
  }

  function exportFileName() {
    return 'ppl_backup_' + new Date().toISOString().slice(0, 10) + '.json';
  }

  async function downloadExport() {
    var text = buildExportJson();
    var name = exportFileName();

    // Десктоп (Chromium-вебвью, Chrome/Edge): системный диалог «Сохранить как» с выбором папки
    if (typeof window.showSaveFilePicker === 'function') {
      try {
        var handle = await window.showSaveFilePicker({
          suggestedName: name,
          types: [{ description: 'JSON (резервная копия дневника)', accept: { 'application/json': ['.json'] } }]
        });
        var w = await handle.createWritable();
        await w.write(text);
        await w.close();
        toast('Файл сохранён: ' + (handle.name || name));
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return; // пользователь отменил диалог
        // API не сработал (например, ограничение вебвью) — откат на обычное скачивание
      }
    }

    // Откат: обычное скачивание (на десктопе файл попадёт в «Загрузки»; в Telegram Desktop — в его загрузки)
    var blob = new Blob([text], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    toast('Скачивание: ' + name + ' (обычно папка «Загрузки»). Если нужен выбор места — используй Chrome/Edge или «Скопировать JSON»');
  }

  function copyExport() {
    var text = buildExportJson();
    function fallback() {
      try {
        var ta = $('export-text');
        if (ta) { ta.focus(); ta.select(); ta.setSelectionRange(0, 999999); }
        var ok = document.execCommand('copy');
        toast(ok ? 'JSON скопирован в буфер обмена' : 'Не удалось скопировать — выдели текст в поле и скопируй вручную');
      } catch (e) {
        toast('Не удалось скопировать — выдели текст в поле и скопируй вручную');
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast('JSON скопирован в буфер обмена');
      }).catch(fallback);
    } else {
      fallback();
    }
  }

  async function importJson(file) {
    try {
      var text = await file.text();
      var data = JSON.parse(text);
      var sessions = data && data.sessions ? data.sessions : [];
      for (var i = 0; i < sessions.length; i++) {
        var s = sessions[i];
        if (!s || !s.day || !Array.isArray(s.sets)) continue;
        var key = sessionKey(s.date || Date.now());
        await store.set(key, JSON.stringify({ day: s.day, variant: (s.variant === 'B' ? 'B' : 'A'), date: s.date || Date.now(), sets: s.sets }));
      }
      if (data && data.active && data.active.day) {
        await store.set('active', JSON.stringify(data.active));
      }
      await loadAll();
      render();
      toast('Импортировано тренировок: ' + sessions.length);
    } catch (e) {
      toast('Не удалось прочитать файл');
    }
  }

  // ------------------- События -------------------
  function onViewClick(e) {
    var t = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!t) return;
    var act = t.getAttribute('data-action');

    if (act === 'start') {
      startWorkout(t.getAttribute('data-day'), t.getAttribute('data-variant'));
    } else if (act === 'set-variant') {
      state.selVariant = t.getAttribute('data-variant') === 'B' ? 'B' : 'A';
      render();
    } else if (act === 'rir') {
      rirSel = parseInt(t.getAttribute('data-rir'), 10) || 0;
      document.querySelectorAll('.rir-btn').forEach(function (b) {
        b.classList.toggle('sel', parseInt(b.getAttribute('data-rir'), 10) === rirSel);
      });
    } else if (act === 'log') {
      logSet();
    } else if (act === 'skip') {
      skipExercise();
    } else if (act === 'finish') {
      finishActive(false).then(render);
    } else if (act === 'view-ex') {
      var vi = parseInt(t.getAttribute('data-ex'), 10);
      if (!isNaN(vi) && state.active) {
        state.editing = null;
        state.viewEx = (vi === currentEx(state.active)) ? null : vi;
        render();
      }
    } else if (act === 'view-current') {
      state.viewEx = null;
      state.editing = null;
      render();
    } else if (act === 'edit') {
      var idx = parseInt(t.getAttribute('data-idx'), 10);
      if (!isNaN(idx) && state.active && state.active.sets[idx]) {
        state.editing = idx;
        render();
      }
    } else if (act === 'cancel-edit') {
      state.editing = null;
      render();
    } else if (act === 'delete-edit') {
      if (state.editing != null && state.active && state.active.sets[state.editing]) {
        state.active.sets.splice(state.editing, 1);
        state.editing = null;
        saveActive().then(function () { render(); toast('Подход удалён'); });
      }
    } else if (act === 'reload') {
      if (HAS_SYNC) {
        syncPull().then(function (ok) {
          if (ok) return true;
          return loadAll().then(function () { return false; });
        }).then(function (ok) {
          render();
          toast(ok ? 'Данные получены с сервера' : 'Сервер недоступен — данные из кэша');
        });
      } else {
        loadAll().then(function () { render(); toast('Данные перезагружены из хранилища'); });
      }
    } else if (act === 'delete-session') {
      var dkey = t.getAttribute('data-key');
      if (state.confirmDelete === dkey) {
        deleteSession(dkey);
      } else {
        state.confirmDelete = dkey;
        render();
        toast('Нажми 🗑 ещё раз, чтобы удалить тренировку (она попадёт в корзину)');
      }
    } else if (act === 'trash-toggle') {
      state.trashOpen = !state.trashOpen;
      state.confirmPurge = null;
      render();
    } else if (act === 'trash-restore') {
      restoreFromTrash(parseInt(t.getAttribute('data-idx'), 10));
    } else if (act === 'trash-purge') {
      var pi = parseInt(t.getAttribute('data-idx'), 10);
      if (state.confirmPurge === pi) purgeTrash(pi);
      else { state.confirmPurge = pi; render(); toast('Нажми ещё раз, чтобы удалить навсегда'); }
    } else if (act === 'trash-clear') {
      if (state.confirmPurge === 'all') purgeTrash(null);
      else { state.confirmPurge = 'all'; render(); toast('Нажми ещё раз, чтобы очистить корзину'); }
    } else if (act === 'toggle') {
      var key = t.getAttribute('data-key');
      state.expanded = (state.expanded === key) ? null : key;
      state.confirmDelete = null;
      render();
    } else if (act === 'export') {
      state.exportOpen = !state.exportOpen;
      render();
    } else if (act === 'export-copy') {
      copyExport();
    } else if (act === 'export-download') {
      downloadExport();
    } else if (act === 'import') {
      $('import-file').click();
    }
  }

  function bindEvents() {
    $('view').addEventListener('click', onViewClick);
    // live-пересчёт разминки по мере ввода рабочего веса (до записи подхода)
    $('view').addEventListener('input', function (e) {
      var t = e.target;
      if (!t || t.id !== 'in-w' || !state.active) return;
      var box = $('warmup-box');
      if (!box || !lastRenderEx) return;
      var w = parseFloat(String(t.value || '').replace(',', '.'));
      box.innerHTML = warmupBlockHtml(lastRenderEx, isFinite(w) ? w : 0);
    });
    $('tabs').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.tab') : null;
      if (!b) return;
      state.tab = b.getAttribute('data-tab');
      render();
      window.scrollTo(0, 0);
    });
    $('import-file').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (f) importJson(f);
      e.target.value = '';
    });
  }

  // Полноэкранный режим (Bot API 8.0+): скрывает верхнюю панель Telegram
  function requestFullscreenSafe() {
    if (!tg) return;
    try {
      if (tg.isFullscreen === true) return;
      if (typeof tg.requestFullscreen === 'function') {
        tg.requestFullscreen();
      } else if (window.Telegram && window.Telegram.WebView && typeof window.Telegram.WebView.postEvent === 'function') {
        // локальный telegram-web-app.js старше Bot API 8.0 — отправляем событие напрямую
        window.Telegram.WebView.postEvent('web_app_request_fullscreen');
      }
    } catch (e) {}
  }

  // Полноэкранный режим: на телефоне — авто; на десктопе — по умолчанию окно, кнопка-переключатель в шапке + Esc из fullscreen
  var APP_VER = '2027-01-02.2';
  function isDesktopPlatform() {
    var p = '';
    try { p = String((tg && tg.platform) || ''); } catch (e) {}
    return ['tdesktop', 'macos', 'windows', 'linux'].indexOf(p) >= 0;
  }
  function exitFullscreenSafe() {
    try {
      if (tg && typeof tg.exitFullscreen === 'function') tg.exitFullscreen();
    } catch (e) {}
  }
  // Кнопка-переключатель на десктопе: fullscreen → свернуть; окно → развернуть на весь экран
  function desktopToggleFullscreen() {
    if (!tg) return;
    var fs = false;
    try { fs = (tg.isFullscreen === true); } catch (e) {}
    if (fs) exitFullscreenSafe();
    else requestFullscreenSafe();
  }
  function tgInfo() {
    if (!tg) return 'браузер (вне Telegram)';
    var p = '?', v = '?', fs = '?';
    try {
      p = tg.platform || '?';
      v = tg.version || '?';
      fs = String(tg.isFullscreen);
    } catch (e) {}
    return 'Telegram platform=' + p + ', version=' + v + ', fullscreen=' + fs + ', exitFs=' + (typeof tg.exitFullscreen === 'function');
  }
  function updateFsButton() {
    var btn = $('fs-exit');
    if (!btn) return;
    if (!(tg && isDesktopPlatform())) { btn.hidden = true; return; }
    var fs = false;
    try { fs = (tg.isFullscreen === true); } catch (e) {}
    btn.hidden = false;
    btn.textContent = fs ? '⤡ Свернуть' : '⛶ Во весь экран';
    btn.title = fs ? 'Выйти из полноэкранного режима (Esc)' : 'Развернуть на весь экран';
  }

  // Отступ под плавающие кнопки Telegram в полноэкранном режиме («✕ Закрыть», меню)
  function insetTopOf(obj) {
    if (obj === null || obj === undefined) return null;
    if (typeof obj === 'number') return obj;
    if (typeof obj.top === 'number') return obj.top;
    return null;
  }
  function applySafeInsets() {
    var root = document.documentElement;
    var top = 0, got = false;
    try {
      if (tg) {
        var a = insetTopOf(tg.safeAreaInset);
        if (a == null) a = insetTopOf(tg.safeAreaInsetTop);
        var b = insetTopOf(tg.contentSafeAreaInset);
        if (b == null) b = insetTopOf(tg.contentSafeAreaInsetTop);
        if (a != null || b != null) { top = (a || 0) + (b || 0); got = true; }
        else if (parseFloat(tg.version) >= 8.0) { top = 56; got = true; }
      }
    } catch (e) {}
    if (got && top > 0) root.style.setProperty('--ui-top', top + 'px');
    else root.style.removeProperty('--ui-top'); // тогда работает CSS-значение по умолчанию из --tg-* переменных
  }

  async function boot() {
    try {
      if (tg) {
        tg.ready();
        tg.expand();
        // Авто-полный экран — только на телефоне; на десктопе по умолчанию оконный режим
        if (!isDesktopPlatform()) requestFullscreenSafe();
        applySafeInsets();
        updateFsButton();
      }
    } catch (e) {}
    try {
      if (tg && typeof tg.onEvent === 'function') {
        ['safeAreaChanged', 'contentSafeAreaChanged', 'fullscreenChanged', 'viewportChanged'].forEach(function (ev) {
          tg.onEvent(ev, function () { applySafeInsets(); updateFsButton(); });
        });
      }
    } catch (e) {}
    try {
      var fsBtn = $('fs-exit');
      if (fsBtn) fsBtn.addEventListener('click', function () { desktopToggleFullscreen(); });
      document.addEventListener('keydown', function (e) {
        if ((e.key === 'Escape' || e.key === 'Esc') && tg && isDesktopPlatform() && tg.isFullscreen === true) exitFullscreenSafe();
      });
    } catch (e) {}
    // если на телефоне полноэкранный режим не включился сразу — пробуем ещё раз при первом касании
    try {
      if (tg && !isDesktopPlatform()) {
        document.addEventListener('click', function () { requestFullscreenSafe(); applySafeInsets(); }, { once: true });
        document.addEventListener('touchend', function () { requestFullscreenSafe(); applySafeInsets(); }, { once: true });
      }
      setTimeout(applySafeInsets, 400);
      setTimeout(applySafeInsets, 1200);
    } catch (e) {}
    bindEvents();
    try { await loadAll(); } catch (e) {}
    if (HAS_SYNC) {
      try { await syncPull(); } catch (e) {}
    }
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
