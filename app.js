(function () {
  'use strict';

  const TOPICS = [
    { id: 'all', name: 'Tất cả' },
    { id: 'nhiet', name: 'Vật lí nhiệt' },
    { id: 'khi', name: 'Khí lí tưởng' },
    { id: 'tu', name: 'Từ trường' },
    { id: 'hatnhan', name: 'Vật lí hạt nhân' }
  ];
  const TOPIC_MAP = Object.fromEntries(TOPICS.map(t => [t.id, t.name]));
  const P2_SCORE = [0, 0.1, 0.25, 0.5, 1.0];
  const EXAM_SECONDS = 50 * 60;

  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');

  const store = {
    get(k, def) {
      try { const v = localStorage.getItem('otvl_' + k); return v ? JSON.parse(v) : def; }
      catch { return def; }
    },
    set(k, v) {
      try { localStorage.setItem('otvl_' + k, JSON.stringify(v)); } catch {}
    }
  };

  function renderMath(el = app) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60), r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function fmtScore(n) {
    return (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
  }

  function parseNum(s) {
    if (s == null) return NaN;
    const t = String(s).trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(',', '.');
    if (!/^-?\d+(\.\d+)?$/.test(t)) return NaN;
    return parseFloat(t);
  }

  function checkP3(userStr, keyStr) {
    const u = parseNum(userStr), k = parseNum(keyStr);
    if (Number.isNaN(u) || Number.isNaN(k)) return false;
    if (Math.abs(u - k) < 1e-6) return true;
    // Allow 4-char sheet rounding when an unofficial practice exam key has >4 chars (e.g. 0,099 -> 0,10)
    if (String(keyStr).length > 4 && Math.abs(u - Number(k.toFixed(2))) < 1e-6) return true;
    return false;
  }

  function gradeExam(exam, ans) {
    let p1 = 0, p1c = 0;
    exam.p1.forEach((q, i) => {
      if (ans.p1[i] && ans.p1[i] === q.ans) { p1 += 0.25; p1c++; }
    });
    let p2 = 0;
    const p2detail = exam.p2.map((q, i) => {
      let c = 0;
      for (let j = 0; j < 4; j++) {
        if (ans.p2[i][j] && ans.p2[i][j] === q.ans[j]) c++;
      }
      const sc = P2_SCORE[c];
      p2 += sc;
      return { correct: c, score: sc };
    });
    let p3 = 0, p3c = 0;
    exam.p3.forEach((q, i) => {
      if (checkP3(ans.p3[i], q.ans)) { p3 += 0.25; p3c++; }
    });
    const total = Math.round((p1 + p2 + p3) * 100) / 100;
    return { total, p1, p1c, p2: Math.round(p2 * 100) / 100, p2detail, p3, p3c };
  }

  // ==================== RANDOM EXAM GENERATOR ====================
  let currentRandomExam = null;
  let randomSeq = 0;

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function stemKey(html) {
    return String(html || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLowerCase().slice(0, 90);
  }

  function groupLenFromPre(preHtml) {
    const txt = String(preHtml || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const head = txt.slice(0, 120);
    const nums = head.match(/\b\d+\b/g);
    if (/c[âa]u\s*\d+\s*,\s*(?:c[âa]u\s*)?\d+\s*v[àa]\s*(?:c[âa]u\s*)?\d+/i.test(head)) return 3;
    if (/c[âa]u\s*(?:h[ỏo]i\s*)?\d+\s*(?:v[àa]|[-–])\s*(?:c[âa]u\s*)?\d+/i.test(head)) return 2;
    if (nums && nums.length >= 2 && /v[àa]/i.test(head)) return Math.min(3, nums.length);
    return 1;
  }

  function rewritePreNumbers(preHtml, startNum, len) {
    const list = len === 2
      ? `Câu ${startNum} và Câu ${startNum + 1}`
      : `Câu ${startNum}, Câu ${startNum + 1} và Câu ${startNum + 2}`;
    const body = String(preHtml || '').replace(
      /^(?:<b>|<i>|\s)*(?:N[ộo]i dung|S[ửu] d[ụu]ng|D[ùu]ng|[ĐD][ọo]c)[^:<]*?(?:c[âa]u[^:<]*)?(?::\s*|<\/b>\s*|<\/i>\s*|<br>\s*)+/i,
      ''
    );
    return `<b>Dùng thông tin sau cho ${list}:</b> ${body}`;
  }

  function extractGroups(exams, partKey) {
    const groups = [];
    exams.forEach(ex => {
      const arr = ex[partKey] || [];
      for (let i = 0; i < arr.length;) {
        const q = arr[i];
        const len = q.pre ? Math.min(groupLenFromPre(q.pre), arr.length - i) : 1;
        const items = [];
        for (let k = 0; k < len; k++) {
          items.push({ ...arr[i + k], src: ex.title });
        }
        groups.push(items);
        i += len;
      }
    });
    return groups;
  }

  function pickExactGroups(groups, target) {
    const pool = shuffleArr(groups);
    const chosen = [];
    const seen = new Set();

    function dfs(idx, rem) {
      if (rem === 0) return true;
      for (let i = idx; i < pool.length; i++) {
        const g = pool[i];
        if (g.length > rem) continue;
        const keys = g.map(q => stemKey(q.stem));
        if (keys.some(k => k && seen.has(k))) continue;
        keys.forEach(k => k && seen.add(k));
        chosen.push(g);
        if (dfs(i + 1, rem - g.length)) return true;
        chosen.pop();
        keys.forEach(k => k && seen.delete(k));
      }
      return false;
    }

    dfs(0, target);
    const out = [];
    chosen.forEach(g => {
      const startNum = out.length + 1;
      g.forEach((q, k) => {
        const copy = { ...q };
        if (k === 0 && g.length > 1 && copy.pre) {
          copy.pre = rewritePreNumbers(copy.pre, startNum, g.length);
        } else if (k > 0) {
          copy.pre = '';
        }
        out.push(copy);
      });
    });
    return out;
  }

  function generateRandomExam() {
    const exams = window.EXAMS || [];
    randomSeq++;
    const p1 = pickExactGroups(extractGroups(exams, 'p1'), 18);
    const p2Pool = shuffleArr(exams.flatMap(ex => (ex.p2 || []).map(q => ({ ...q, src: ex.title }))));
    const p2 = [];
    const seen2 = new Set();
    for (const q of p2Pool) {
      const k = stemKey(q.stem);
      if (k && seen2.has(k)) continue;
      if (k) seen2.add(k);
      p2.push({ ...q });
      if (p2.length === 4) break;
    }
    const p3 = pickExactGroups(extractGroups(exams, 'p3'), 6);
    const ts = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    return {
      id: 'random',
      isRandom: true,
      title: `Đề ngẫu nhiên #${randomSeq} (${ts})`,
      tag: 'Ngẫu nhiên',
      p1, p2, p3
    };
  }

  // Export pure helpers for unit testing in Node if needed
  window.__OTVL = { parseNum, checkP3, gradeExam, generateRandomExam };

  // Global timer & active state cleanup on route change
  let timerId = null;
  let keyHandler = null;
  function cleanup() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (keyHandler) { window.removeEventListener('keydown', keyHandler); keyHandler = null; }
    document.body.classList.remove('nav-open');
  }

  function setActiveNav(route) {
    document.querySelectorAll('.nav a').forEach(a => {
      const href = a.getAttribute('href').slice(1);
      a.classList.toggle('active', route === href || (href !== '/' && route.startsWith(href)));
    });
  }

  function route() {
    cleanup();
    const raw = (location.hash || '#/').slice(1);
    const [path] = raw.split('?');
    setActiveNav(path);
    if (path === '/' || path === '') return viewHome();
    if (path === '/de') return viewExamList();
    if (path.startsWith('/de/')) return viewExam(path.slice(4));
    if (path === '/flashcard') return viewFlashcards();
    if (path === '/lythuyet') return viewTheory();
    if (path === '/onnhanh') return viewQuiz();
    viewHome();
  }

  // ==================== HOME ====================
  function viewHome() {
    const scores = store.get('scores', {});
    const doneExams = Object.keys(scores).length;
    const knownFC = Object.keys(store.get('fc_known', {})).length;
    const totalFC = (window.FLASHCARDS || []).length;
    const totalEX = (window.EXAMS || []).length;
    const totalQZ = (window.QUIZ || []).length;

    app.innerHTML = `
      <section class="hero">
        <h1>Ôn thi Tốt nghiệp THPT môn Vật lí</h1>
        <p>Hệ thống luyện đề chuẩn cấu trúc 2025–2026 (có phiếu tô trắc nghiệm, bấm giờ và chấm điểm tự động), flashcard công thức, tóm tắt lý thuyết kèm hình vẽ bản chất và trắc nghiệm ôn nhanh theo từng chuyên đề.</p>
        <div class="row" style="margin-top:18px">
          <a class="btn" href="#/de" style="background:#fff;color:var(--pri);border:0">📝 Vào phòng luyện đề</a>
          <button type="button" class="btn" id="home-rnd" style="background:#ffd43b;color:#1e2433;border:0">🎲 Tạo đề ngẫu nhiên</button>
          <a class="btn" href="#/lythuyet" style="background:rgba(255,255,255,.16);color:#fff;border-color:rgba(255,255,255,.4)">📘 Xem lý thuyết có hình vẽ</a>
        </div>
      </section>

      <section class="grid" style="margin-bottom:24px">
        <a class="card feature" href="#/de">
          <div class="ic">📝</div>
          <h3>Phòng luyện đề (${totalEX} đề)</h3>
          <p>Chọn đáp án dưới mỗi câu hoặc tô trên phiếu trắc nghiệm chuẩn Bộ GD&amp;ĐT. Bấm giờ 50 phút, chấm điểm tự động kèm lời giải chi tiết.</p>
          <div style="margin-top:10px"><span class="pill">Đã làm ${doneExams}/${totalEX} đề</span></div>
        </a>
        <a class="card feature" href="#/flashcard">
          <div class="ic">🃏</div>
          <h3>Flashcard (${totalFC} thẻ)</h3>
          <p>Lật thẻ ôn nhanh định nghĩa, công thức, đơn vị, hằng số và các bẫy hay gặp trong đề thi theo từng chương.</p>
          <div style="margin-top:10px"><span class="pill">Đã thuộc ${knownFC}/${totalFC} thẻ</span></div>
        </a>
        <a class="card feature" href="#/lythuyet">
          <div class="ic">📘</div>
          <h3>Tóm tắt lý thuyết</h3>
          <p>Hệ thống kiến thức 4 chương Vật lí 12 kèm hình vẽ minh hoạ trực quan giúp hiểu rõ bản chất vật lí.</p>
          <div style="margin-top:10px"><span class="pill">4 chương · 10+ hình vẽ</span></div>
        </a>
        <a class="card feature" href="#/onnhanh">
          <div class="ic">⚡</div>
          <h3>Trắc nghiệm ôn nhanh</h3>
          <p>${totalQZ} câu trắc nghiệm chia theo 4 phần kiến thức, chấm ngay từng câu kèm giải thích chi tiết.</p>
          <div style="margin-top:10px"><span class="pill">4 chuyên đề · ${totalQZ} câu</span></div>
        </a>
      </section>

      <section class="card">
        <h2 style="margin-top:0">Cách tính điểm môn Vật lí – Kỳ thi TN THPT 2025–2026</h2>
        <p class="muted" style="margin-top:0">Thời gian làm bài: <b>50 phút</b> · Tổng số câu: <b>28 câu</b> (40 lệnh hỏi) · Thang điểm: <b>10,00</b></p>
        <table class="score-table">
          <tr><th>Phần thi</th><th>Số câu</th><th>Quy tắc chấm điểm</th><th>Điểm tối đa</th></tr>
          <tr>
            <td><b>Phần I</b> – Trắc nghiệm nhiều lựa chọn</td>
            <td>18 câu</td>
            <td>Mỗi câu chọn đúng 1 phương án được <b>0,25 điểm</b></td>
            <td><b>4,50 điểm</b></td>
          </tr>
          <tr>
            <td><b>Phần II</b> – Trắc nghiệm Đúng / Sai</td>
            <td>4 câu (mỗi câu 4 ý a, b, c, d)</td>
            <td>Đúng 1 ý: <b>0,10</b> · Đúng 2 ý: <b>0,25</b> · Đúng 3 ý: <b>0,50</b> · Đúng 4 ý: <b>1,00 điểm</b></td>
            <td><b>4,00 điểm</b></td>
          </tr>
          <tr>
            <td><b>Phần III</b> – Trắc nghiệm trả lời ngắn</td>
            <td>6 câu</td>
            <td>Mỗi câu điền/tô đúng giá trị được <b>0,25 điểm</b></td>
            <td><b>1,50 điểm</b></td>
          </tr>
        </table>
      </section>
    `;
    const hr = $('#home-rnd');
    if (hr) hr.onclick = () => { currentRandomExam = generateRandomExam(); location.hash = '#/de/random'; };
  }

  // ==================== EXAM LIST ====================
  function viewExamList() {
    const exams = window.EXAMS || [];
    const scores = store.get('scores', {});
    const rndRec = store.get('random_stats', null);
    app.innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <div>
          <h1 style="margin-bottom:2px">📝 Phòng luyện đề Vật lí</h1>
          <p class="muted" style="margin:0">Chọn đề để bắt đầu. Bạn có thể chuyển đổi linh hoạt giữa chế độ <b>chọn dưới mỗi câu</b> và <b>phiếu trả lời trắc nghiệm</b> bất cứ lúc nào.</p>
        </div>
      </div>
      <div class="card" style="margin-bottom:18px;border:2px solid var(--pri);background:linear-gradient(135deg,#edf2ff,#fff)">
        <div class="row" style="justify-content:space-between;gap:14px">
          <div>
            <div class="row" style="gap:8px;margin-bottom:4px">
              <span class="pill" style="background:var(--pri);color:#fff">🎲 Đề trộn tự động</span>
              ${rndRec ? `<span class="pill ok">Đã làm ${rndRec.count} đề · Cao nhất: ${fmtScore(rndRec.best)}đ</span>` : ''}
            </div>
            <h3 style="margin:4px 0">Tạo đề thi mới ngẫu nhiên chuẩn cấu trúc 2025–2026</h3>
            <div class="muted" style="font-size:.92rem">Trộn ngẫu nhiên 18 câu Phần I + 4 câu Phần II + 6 câu Phần III từ ngân hàng ${exams.length} đề (giữ nguyên nhóm câu có chung ngữ liệu, không trùng lặp).</div>
          </div>
          <div class="row">
            <button type="button" class="btn pri" id="mk-rnd-inline">🎲 Tạo &amp; làm ngay</button>
            <button type="button" class="btn" id="mk-rnd-sheet">🎲 Tạo &amp; dùng phiếu tô</button>
          </div>
        </div>
      </div>
      <div class="grid">
        ${exams.map((ex, idx) => {
          const rec = scores[ex.id];
          return `
            <div class="card exam-item" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px">
              <div>
                <div class="row" style="justify-content:space-between">
                  <span class="pill">${ex.tag}</span>
                  ${rec ? `<span class="pill ok">Cao nhất: ${fmtScore(rec.best)}đ</span>` : `<span class="muted" style="font-size:.82rem">Chưa làm</span>`}
                </div>
                <h3>Đề ${idx + 1}: ${ex.title}</h3>
                <div class="meta">18 câu TN · 4 câu Đ/S · 6 câu TLN · 50 phút</div>
                ${rec ? `<div class="meta" style="margin-top:4px">Lần gần nhất: ${fmtScore(rec.last)}đ (${fmtTime(rec.used)})</div>` : ''}
              </div>
              <div class="row">
                <a class="btn pri sm" href="#/de/${ex.id}">Làm đề</a>
                <a class="btn sm" href="#/de/${ex.id}?mode=sheet">Dùng phiếu tô</a>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    const bIn = $('#mk-rnd-inline');
    if (bIn) bIn.onclick = () => { currentRandomExam = generateRandomExam(); location.hash = '#/de/random'; };
    const bSh = $('#mk-rnd-sheet');
    if (bSh) bSh.onclick = () => { currentRandomExam = generateRandomExam(); location.hash = '#/de/random?mode=sheet'; };
  }

  // ==================== EXAM ROOM ====================
  function viewExam(examId) {
    let exam;
    if (examId === 'random') {
      if (!currentRandomExam) currentRandomExam = generateRandomExam();
      exam = currentRandomExam;
    } else {
      exam = (window.EXAMS || []).find(e => e.id === examId);
    }
    if (!exam) { location.hash = '#/de'; return; }

    const initMode = location.hash.includes('mode=sheet') ? 'sheet' : 'inline';
    const state = {
      mode: initMode, // 'inline' | 'sheet'
      ans: {
        p1: Array(exam.p1.length).fill(null),
        p2: exam.p2.map(() => [null, null, null, null]),
        p3: Array(exam.p3.length).fill(''),
        p3cols: exam.p3.map(() => ['', '', '', ''])
      },
      submitted: false,
      result: null,
      remaining: EXAM_SECONDS,
      paused: false,
      elapsed: 0
    };

    function syncColsFromStr(i) {
      const s = (state.ans.p3[i] || '').replace('.', ',').slice(0, 4);
      state.ans.p3cols[i] = [0, 1, 2, 3].map(c => s[c] || '');
    }
    function syncStrFromCols(i) {
      state.ans.p3[i] = state.ans.p3cols[i].join('');
    }
    function countAnswered() {
      let n = 0;
      state.ans.p1.forEach(v => { if (v) n++; });
      state.ans.p2.forEach(arr => { if (arr.some(Boolean)) n++; });
      state.ans.p3.forEach(v => { if (v && v.trim()) n++; });
      return n;
    }

    function submit(auto = false) {
      if (state.submitted) return;
      const done = countAnswered();
      if (!auto && done < 28) {
        if (!confirm(`Bạn mới trả lời ${done}/28 câu. Vẫn nộp bài và chấm điểm?`)) return;
      }
      state.submitted = true;
      state.paused = true;
      if (timerId) { clearInterval(timerId); timerId = null; }
      state.result = gradeExam(exam, state.ans);
      if (exam.isRandom) {
        const rs = store.get('random_stats', { count: 0, best: 0 });
        store.set('random_stats', { count: rs.count + 1, best: Math.max(rs.best, state.result.total), last: state.result.total });
      } else {
        const scores = store.get('scores', {});
        const prev = scores[exam.id];
        scores[exam.id] = {
          best: prev ? Math.max(prev.best, state.result.total) : state.result.total,
          last: state.result.total,
          used: state.elapsed,
          at: Date.now()
        };
        store.set('scores', scores);
      }
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderBar() {
      const done = countAnswered();
      const warn = !state.submitted && state.remaining <= 300;
      return `
        <div class="exam-bar">
          <a class="btn sm" href="#/de">← Danh sách</a>
          <strong style="flex:1;min-width:180px">${exam.title}</strong>
          <div class="seg" role="group" aria-label="Chế độ làm bài">
            <button type="button" class="${state.mode === 'inline' ? 'on' : ''}" data-mode="inline">Chọn dưới câu</button>
            <button type="button" class="${state.mode === 'sheet' ? 'on' : ''}" data-mode="sheet">Phiếu trắc nghiệm</button>
          </div>
          <span class="pill" id="ex-prog">${done}/28 câu</span>
          <span class="timer ${warn ? 'warn' : ''}" id="ex-timer">${fmtTime(state.remaining)}</span>
          ${!state.submitted ? `
            <button type="button" class="btn sm" id="ex-pause">${state.paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'}</button>
            <button type="button" class="btn pri sm" id="ex-submit">Nộp bài</button>
          ` : `
            <button type="button" class="btn pri sm" id="ex-retry">Làm lại đề này</button>
          `}
          ${exam.isRandom ? `<button type="button" class="btn sm" id="ex-newrnd">🎲 Đề mới</button>` : ''}
        </div>
      `;
    }

    function renderResult() {
      if (!state.submitted || !state.result) return '';
      const r = state.result;
      const pct = Math.min(100, Math.round(r.total * 10));
      return `
        <section class="card" style="margin-bottom:18px;border-color:var(--pri)">
          <div class="result-hero">
            <div>
              <div class="muted">Tổng điểm (thang 10)</div>
              <div class="big-score">${fmtScore(r.total)}<small> / 10</small></div>
              <div class="muted" style="margin-top:4px">Thời gian làm bài: <b>${fmtTime(state.elapsed)}</b></div>
            </div>
            <div style="flex:1;min-width:260px">
              <div class="bar" style="margin-bottom:12px"><i style="width:${pct}%"></i></div>
              <table class="score-table">
                <tr><th>Phần</th><th>Kết quả</th><th>Điểm</th></tr>
                <tr><td>Phần I (18 câu × 0,25)</td><td>Đúng ${r.p1c}/18 câu</td><td><b>${fmtScore(r.p1)}</b> / 4,50</td></tr>
                <tr><td>Phần II (4 câu Đ/S)</td><td>${r.p2detail.map((d, i) => `C${i + 1}: ${d.correct}/4 ý`).join(' · ')}</td><td><b>${fmtScore(r.p2)}</b> / 4,00</td></tr>
                <tr><td>Phần III (6 câu × 0,25)</td><td>Đúng ${r.p3c}/6 câu</td><td><b>${fmtScore(r.p3)}</b> / 1,50</td></tr>
              </table>
            </div>
          </div>
        </section>
      `;
    }

    function renderSol(solHtml, extra = '') {
      if (!state.submitted) return '';
      if (!solHtml && !extra) return '';
      return `<details class="sol"><summary>Xem lời giải &amp; đáp án</summary><div style="margin-top:6px">${extra}${solHtml || ''}</div></details>`;
    }

    function renderQuestions() {
      const sheetOnly = state.mode === 'sheet';
      const L = ['A', 'B', 'C', 'D'];
      const stL = ['a', 'b', 'c', 'd'];

      let html = `<div class="part-title">PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (18 câu · 0,25đ/câu)</div>`;
      exam.p1.forEach((q, i) => {
        if (q.pre) html += `<div class="ctx">${q.pre}</div>`;
        const picked = state.ans.p1[i];
        let badge = '';
        if (state.submitted) {
          badge = picked === q.ans
            ? `<span class="mark ok">✓ Đúng (+0,25đ)</span>`
            : `<span class="mark bad">✗ Sai · Đáp án: ${q.ans}</span>`;
        }
        html += `<div class="q" id="q-p1-${i}"><div class="stem"><span class="qn">Câu ${i + 1}.</span> ${q.stem} ${badge}</div>`;
        if (sheetOnly) {
          html += `<div class="opts-static">${q.opts.map((o, k) => {
            let sty = '';
            if (state.submitted && L[k] === q.ans) sty = ' style="color:var(--ok);font-weight:700"';
            else if (state.submitted && L[k] === picked && picked !== q.ans) sty = ' style="color:var(--bad);text-decoration:line-through"';
            return `<div${sty}><b>${L[k]}.</b> ${o}</div>`;
          }).join('')}</div>`;
        } else {
          html += `<div class="opts">${q.opts.map((o, k) => {
            const c = L[k];
            let cls = 'opt';
            if (state.submitted) {
              if (c === q.ans) cls += ' right';
              else if (c === picked) cls += ' wrong';
            } else if (c === picked) cls += ' sel';
            return `<div class="${cls}" data-p1="${i}" data-v="${c}"><span class="L">${c}</span><div>${o}</div></div>`;
          }).join('')}</div>`;
        }
        html += renderSol(q.sol, q.src ? `<div class="src-tag" style="margin-bottom:4px">Nguồn: ${q.src}</div>` : '') + `</div>`;
      });

      html += `<div class="part-title">PHẦN II. Câu trắc nghiệm đúng sai (4 câu · đúng 1/2/3/4 ý được 0,1/0,25/0,5/1,0đ)</div>`;
      exam.p2.forEach((q, i) => {
        let badge = '';
        if (state.submitted) {
          const d = state.result.p2detail[i];
          badge = `<span class="mark ${d.correct === 4 ? 'ok' : d.correct === 0 ? 'bad' : ''}">Đúng ${d.correct}/4 ý (+${fmtScore(d.score)}đ)</span>`;
        }
        html += `<div class="q" id="q-p2-${i}"><div class="stem"><span class="qn">Câu ${i + 1}.</span> ${q.stem} ${badge}</div>`;
        q.st.forEach((s, j) => {
          const picked = state.ans.p2[i][j];
          const key = q.ans[j];
          if (sheetOnly) {
            let m = '';
            if (state.submitted) {
              const ok = picked === key;
              m = ` <span class="mark ${ok ? 'ok' : 'bad'}">[Đáp án: ${key === 'D' ? 'Đúng' : 'Sai'}${picked ? (ok ? ' ✓' : ' ✗') : ' – bỏ trống'}]</span>`;
            }
            html += `<div style="margin:6px 0"><b>${stL[j]})</b> ${s}${m}</div>`;
          } else {
            const ok = state.submitted && picked === key;
            const bad = state.submitted && picked !== key;
            const bg = state.submitted ? (ok ? 'background:var(--ok-2);border-color:var(--ok)' : 'background:var(--bad-2);border-color:var(--bad)') : '';
            html += `
              <div class="stmt" style="${bg}">
                <div class="txt"><b>${stL[j]})</b> ${s}${state.submitted && bad ? ` <span class="mark ok">(Đáp án: ${key === 'D' ? 'Đúng' : 'Sai'})</span>` : ''}</div>
                <div class="tf">
                  <button type="button" class="d ${picked === 'D' ? 'on' : ''}" data-p2="${i}" data-j="${j}" data-v="D" ${state.submitted ? 'disabled' : ''}>Đúng</button>
                  <button type="button" class="s ${picked === 'S' ? 'on' : ''}" data-p2="${i}" data-j="${j}" data-v="S" ${state.submitted ? 'disabled' : ''}>Sai</button>
                </div>
              </div>`;
          }
        });
        html += renderSol(q.sol, q.src ? `<div class="src-tag" style="margin-bottom:4px">Nguồn: ${q.src}</div>` : '') + `</div>`;
      });

      html += `<div class="part-title">PHẦN III. Câu trắc nghiệm trả lời ngắn (6 câu · 0,25đ/câu)</div>`;
      exam.p3.forEach((q, i) => {
        if (q.pre) html += `<div class="ctx">${q.pre}</div>`;
        const val = state.ans.p3[i] || '';
        const isOk = state.submitted && checkP3(val, q.ans);
        const badge = state.submitted
          ? (isOk
            ? `<span class="mark ok">✓ Đúng (+0,25đ)</span>`
            : `<span class="mark bad">✗ Sai · Đáp án: ${q.ans}</span>`)
          : '';
        html += `<div class="q" id="q-p3-${i}"><div class="stem"><span class="qn">Câu ${i + 1}.</span> ${q.stem} ${badge}</div>`;
        if (!sheetOnly) {
          html += `
            <div class="row" style="margin-top:8px">
              <label for="in-p3-${i}"><b>Đáp số:</b></label>
              <input id="in-p3-${i}" class="short-in" maxlength="6" placeholder="VD: 12,5" value="${val.replace(/"/g, '&quot;')}" data-p3="${i}" ${state.submitted ? 'disabled' : ''}>
              <span class="muted" style="font-size:.85rem">Dùng dấu phẩy (,) hoặc dấu chấm (.) đều được</span>
            </div>`;
        } else if (state.submitted) {
          html += `<div class="muted" style="font-size:.9rem">Bạn đã tô: <b>${val || '(bỏ trống)'}</b> · Đáp án chuẩn: <b style="color:var(--ok)">${q.ans}</b></div>`;
        }
        html += renderSol(q.sol, q.src ? `<div class="src-tag" style="margin-bottom:4px">Nguồn: ${q.src}</div>` : '') + `</div>`;
      });

      return html;
    }

    function renderSheet() {
      const L = ['A', 'B', 'C', 'D'];
      const stL = ['a', 'b', 'c', 'd'];

      const p1Col = (from, to) => {
        let rows = `<div class="sh-head" style="padding-left:28px">${L.map(c => `<span>${c}</span>`).join('')}</div>`;
        for (let i = from; i < to; i++) {
          const picked = state.ans.p1[i], key = exam.p1[i].ans;
          rows += `<div class="sh-row">
            <a class="n" href="javascript:void(0)" data-jump="q-p1-${i}" title="Tới câu ${i + 1}">${i + 1}</a>
            ${L.map(c => {
              let cls = 'bub';
              if (picked === c) cls += ' on';
              if (state.submitted) {
                if (c === key) cls += ' right';
                else if (c === picked) cls += ' wrongpick';
              }
              return `<button type="button" class="${cls}" data-p1="${i}" data-v="${c}" ${state.submitted ? 'disabled' : ''}>${c}</button>`;
            }).join('')}
          </div>`;
        }
        return `<div class="sh-box">${rows}</div>`;
      };

      const p2Boxes = exam.p2.map((q, i) => `
        <div class="sh-box">
          <div class="ttl"><a href="javascript:void(0)" data-jump="q-p2-${i}" style="color:inherit">Câu ${i + 1}</a></div>
          <div class="sub"><span>Đúng</span><span>Sai</span></div>
          ${stL.map((l, j) => {
            const picked = state.ans.p2[i][j], key = q.ans[j];
            const bCls = v => {
              let cls = 'bub';
              if (picked === v) cls += ' on';
              if (state.submitted) {
                if (v === key) cls += ' right';
                else if (v === picked) cls += ' wrongpick';
              }
              return cls;
            };
            return `<div class="sh-row">
              <span class="n">${l})</span>
              <div class="bubs">
                <button type="button" class="${bCls('D')}" data-p2="${i}" data-j="${j}" data-v="D" ${state.submitted ? 'disabled' : ''}></button>
                <button type="button" class="${bCls('S')}" data-p2="${i}" data-j="${j}" data-v="S" ${state.submitted ? 'disabled' : ''}></button>
              </div>
            </div>`;
          }).join('')}
        </div>
      `).join('');

      const p3Boxes = exam.p3.map((q, i) => {
        const cols = state.ans.p3cols[i];
        const ok = state.submitted && checkP3(state.ans.p3[i], q.ans);
        const gridRows = [];
        // Row '-' (col 0 only, per Bộ GD&ĐT sheet)
        gridRows.push(`<span class="lab">−</span>`);
        for (let c = 0; c < 4; c++) {
          gridRows.push(c === 0
            ? `<button type="button" class="bub ${cols[0] === '-' ? 'on' : ''}" data-sh3="${i}" data-c="0" data-ch="-" ${state.submitted ? 'disabled' : ''}></button>`
            : `<span></span>`);
        }
        // Row ',' (cols 1 and 2, per Bộ GD&ĐT sheet)
        gridRows.push(`<span class="lab">,</span>`);
        for (let c = 0; c < 4; c++) {
          gridRows.push((c === 1 || c === 2)
            ? `<button type="button" class="bub ${cols[c] === ',' ? 'on' : ''}" data-sh3="${i}" data-c="${c}" data-ch="," ${state.submitted ? 'disabled' : ''}></button>`
            : `<span></span>`);
        }
        // Rows 0..9
        for (let d = 0; d <= 9; d++) {
          const ch = String(d);
          gridRows.push(`<span class="lab">${ch}</span>`);
          for (let c = 0; c < 4; c++) {
            gridRows.push(`<button type="button" class="bub ${cols[c] === ch ? 'on' : ''}" data-sh3="${i}" data-c="${c}" data-ch="${ch}" ${state.submitted ? 'disabled' : ''}></button>`);
          }
        }
        return `
          <div class="sh-box" style="${state.submitted ? (ok ? 'border-color:var(--ok)' : 'border-color:var(--bad)') : ''}">
            <div class="ttl"><a href="javascript:void(0)" data-jump="q-p3-${i}" style="color:inherit">Câu ${i + 1}</a>${state.submitted ? ` <small style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${ok ? '✓' : q.ans}</small>` : ''}</div>
            <div class="write">${cols.map(ch => `<span>${ch}</span>`).join('')}</div>
            <div class="grid4">${gridRows.join('')}</div>
          </div>`;
      }).join('');

      return `
        <aside class="sheet">
          <h3>PHIẾU TRẢ LỜI TRẮC NGHIỆM</h3>
          <h4>PHẦN I</h4>
          <div class="sh-p1">${p1Col(0, 9)}${p1Col(9, 18)}</div>
          <h4>PHẦN II</h4>
          <div class="sh-p2">${p2Boxes}</div>
          <h4>PHẦN III</h4>
          <div class="sh-p3">${p3Boxes}</div>
        </aside>
      `;
    }

    function render() {
      const y = window.scrollY;
      app.innerHTML = `
        ${renderBar()}
        ${renderResult()}
        <div class="exam-wrap ${state.mode === 'sheet' ? 'sheet-mode' : ''}">
          <div>${renderQuestions()}</div>
          ${state.mode === 'sheet' ? renderSheet() : ''}
        </div>
      `;
      bindEvents();
      if (y > 0 && !state.submitted) window.scrollTo(0, y);
    }

    function updateProgress() {
      const el = $('#ex-prog');
      if (el) el.textContent = `${countAnswered()}/28 câu`;
    }

    function bindEvents() {
      app.querySelectorAll('[data-mode]').forEach(btn => {
        btn.onclick = () => {
          const m = btn.dataset.mode;
          if (m === state.mode) return;
          if (m === 'sheet') exam.p3.forEach((_, i) => syncColsFromStr(i));
          state.mode = m;
          render();
        };
      });
      const pauseBtn = $('#ex-pause');
      if (pauseBtn) pauseBtn.onclick = () => { state.paused = !state.paused; pauseBtn.textContent = state.paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'; };
      const submitBtn = $('#ex-submit');
      if (submitBtn) submitBtn.onclick = () => submit(false);
      const retryBtn = $('#ex-retry');
      if (retryBtn) retryBtn.onclick = () => viewExam(examId);
      const newRndBtn = $('#ex-newrnd');
      if (newRndBtn) newRndBtn.onclick = () => {
        if (!state.submitted && countAnswered() > 0 && !confirm('Tạo đề ngẫu nhiên mới? Bài đang làm sẽ bị xoá.')) return;
        currentRandomExam = generateRandomExam();
        if (timerId) { clearInterval(timerId); timerId = null; }
        viewExam('random');
      };

      // Jump to question from sheet
      app.querySelectorAll('[data-jump]').forEach(a => {
        a.onclick = () => {
          const t = document.getElementById(a.dataset.jump);
          if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
      });

      if (state.submitted) return;

      // Part I clicks (both inline and sheet)
      app.querySelectorAll('[data-p1]').forEach(el => {
        el.onclick = () => {
          const i = +el.dataset.p1, v = el.dataset.v;
          state.ans.p1[i] = state.ans.p1[i] === v ? null : v;
          if (state.mode === 'inline') {
            const box = document.getElementById(`q-p1-${i}`);
            box.querySelectorAll('[data-p1]').forEach(o => o.classList.toggle('sel', o.dataset.v === state.ans.p1[i]));
          } else {
            app.querySelectorAll(`.sheet [data-p1="${i}"]`).forEach(b => b.classList.toggle('on', b.dataset.v === state.ans.p1[i]));
          }
          updateProgress();
        };
      });

      // Part II clicks
      app.querySelectorAll('[data-p2]').forEach(el => {
        el.onclick = () => {
          const i = +el.dataset.p2, j = +el.dataset.j, v = el.dataset.v;
          state.ans.p2[i][j] = state.ans.p2[i][j] === v ? null : v;
          const scope = state.mode === 'sheet' ? '.sheet ' : '';
          app.querySelectorAll(`${scope}[data-p2="${i}"][data-j="${j}"]`).forEach(b => {
            b.classList.toggle('on', b.dataset.v === state.ans.p2[i][j]);
          });
          updateProgress();
        };
      });

      // Part III inline inputs
      app.querySelectorAll('[data-p3]').forEach(inp => {
        inp.oninput = () => {
          const i = +inp.dataset.p3;
          state.ans.p3[i] = inp.value;
          syncColsFromStr(i);
          updateProgress();
        };
      });

      // Part III sheet bubbles
      app.querySelectorAll('[data-sh3]').forEach(b => {
        b.onclick = () => {
          const i = +b.dataset.sh3, c = +b.dataset.c, ch = b.dataset.ch;
          state.ans.p3cols[i][c] = state.ans.p3cols[i][c] === ch ? '' : ch;
          syncStrFromCols(i);
          const box = b.closest('.sh-box');
          box.querySelectorAll(`[data-sh3="${i}"][data-c="${c}"]`).forEach(x => {
            x.classList.toggle('on', x.dataset.ch === state.ans.p3cols[i][c]);
          });
          const spans = box.querySelectorAll('.write span');
          state.ans.p3cols[i].forEach((val, idx) => { spans[idx].textContent = val; });
          updateProgress();
        };
      });
    }

    render();
    timerId = setInterval(() => {
      if (state.paused || state.submitted) return;
      state.remaining--;
      state.elapsed++;
      const t = $('#ex-timer');
      if (t) {
        t.textContent = fmtTime(state.remaining);
        t.classList.toggle('warn', state.remaining <= 300);
      }
      if (state.remaining <= 0) submit(true);
    }, 1000);
  }

  // ==================== FLASHCARDS ====================
  function viewFlashcards() {
    const all = (window.FLASHCARDS || []).map((c, idx) => ({ ...c, id: idx }));
    let topic = 'all';
    let onlyUnknown = false;
    let known = store.get('fc_known', {});
    let deck = [];
    let pos = 0;
    let flipped = false;

    function rebuild(shuffle = false) {
      deck = all.filter(c => (topic === 'all' || c.t === topic) && (!onlyUnknown || !known[c.id]));
      if (shuffle) {
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
      }
      pos = 0;
      flipped = false;
    }

    function render() {
      const totalInTopic = all.filter(c => topic === 'all' || c.t === topic);
      const knownInTopic = totalInTopic.filter(c => known[c.id]).length;
      const card = deck[pos];

      app.innerHTML = `
        <h1>🃏 Flashcard Vật lí</h1>
        <div class="row" style="margin-bottom:14px">
          <div class="seg">
            ${TOPICS.map(t => `<button type="button" class="${topic === t.id ? 'on' : ''}" data-tp="${t.id}">${t.name}</button>`).join('')}
          </div>
          <label class="row" style="gap:6px;cursor:pointer;margin-left:auto">
            <input type="checkbox" id="fc-unk" ${onlyUnknown ? 'checked' : ''}> Chỉ hiện thẻ chưa thuộc
          </label>
        </div>

        <div class="card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <span class="muted">${deck.length ? `Thẻ <b>${pos + 1} / ${deck.length}</b>` : 'Không còn thẻ nào'}</span>
            <span class="pill ok">Đã thuộc: ${knownInTopic} / ${totalInTopic.length}</span>
          </div>
          ${card ? `
            <div class="fc-stage">
              <div class="fc ${flipped ? 'flip' : ''}" id="fc-card">
                <div class="side front">
                  <span class="pill tag">${TOPIC_MAP[card.t]}</span>
                  <div>${card.f}</div>
                  <span class="hint">Nhấn thẻ hoặc phím Space để lật</span>
                </div>
                <div class="side back">
                  <span class="pill tag">${TOPIC_MAP[card.t]} · Đáp án</span>
                  <div>${card.b}</div>
                  <span class="hint">Nhấn lần nữa để quay lại mặt trước</span>
                </div>
              </div>
            </div>
            <div class="fc-ctrl">
              <button type="button" class="btn" id="fc-prev" ${pos === 0 ? 'disabled' : ''}>← Trước</button>
              <button type="button" class="btn" id="fc-flip">🔄 Lật thẻ</button>
              <button type="button" class="btn ${known[card.id] ? 'pri' : ''}" id="fc-know">${known[card.id] ? '✓ Đã thuộc (bỏ đánh dấu)' : '✓ Đánh dấu đã thuộc'}</button>
              <button type="button" class="btn" id="fc-next" ${pos >= deck.length - 1 ? 'disabled' : ''}>Sau →</button>
              <button type="button" class="btn" id="fc-shuf">🔀 Trộn thẻ</button>
            </div>
          ` : `
            <div style="text-align:center;padding:40px 10px">
              <p>🎉 Bạn đã thuộc hết các thẻ trong bộ lọc này!</p>
              <button type="button" class="btn pri" id="fc-reset">Xem lại tất cả thẻ</button>
            </div>
          `}
        </div>
      `;
      renderMath(app);

      app.querySelectorAll('[data-tp]').forEach(b => {
        b.onclick = () => { topic = b.dataset.tp; rebuild(false); render(); };
      });
      $('#fc-unk').onchange = e => { onlyUnknown = e.target.checked; rebuild(false); render(); };
      const toggleFlip = () => {
        flipped = !flipped;
        const c = $('#fc-card'); if (c) c.classList.toggle('flip', flipped);
      };
      const fcEl = $('#fc-card');
      if (fcEl) fcEl.onclick = toggleFlip;
      const flBtn = $('#fc-flip'); if (flBtn) flBtn.onclick = toggleFlip;
      const prBtn = $('#fc-prev'); if (prBtn) prBtn.onclick = () => { if (pos > 0) { pos--; flipped = false; render(); } };
      const nxBtn = $('#fc-next'); if (nxBtn) nxBtn.onclick = () => { if (pos < deck.length - 1) { pos++; flipped = false; render(); } };
      const shBtn = $('#fc-shuf'); if (shBtn) shBtn.onclick = () => { rebuild(true); render(); };
      const knBtn = $('#fc-know');
      if (knBtn) knBtn.onclick = () => {
        if (known[card.id]) delete known[card.id]; else known[card.id] = 1;
        store.set('fc_known', known);
        if (onlyUnknown) {
          deck.splice(pos, 1);
          if (pos >= deck.length) pos = Math.max(0, deck.length - 1);
          flipped = false;
        }
        render();
      };
      const rsBtn = $('#fc-reset');
      if (rsBtn) rsBtn.onclick = () => { onlyUnknown = false; rebuild(false); render(); };
    }

    keyHandler = e => {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') { e.preventDefault(); const b = $('#fc-flip'); if (b) b.click(); }
      else if (e.code === 'ArrowRight') { const b = $('#fc-next'); if (b && !b.disabled) b.click(); }
      else if (e.code === 'ArrowLeft') { const b = $('#fc-prev'); if (b && !b.disabled) b.click(); }
    };
    window.addEventListener('keydown', keyHandler);

    rebuild(false);
    render();
  }

  // ==================== THEORY ====================
  function viewTheory() {
    const chapters = window.THEORY || [];
    let query = '';

    function render() {
      const q = query.trim().toLowerCase();
      const filtered = chapters.map(ch => ({
        ...ch,
        sections: ch.sections.filter(s => !q || (ch.title + ' ' + s.title + ' ' + s.html).toLowerCase().includes(q))
      })).filter(ch => ch.sections.length);

      app.innerHTML = `
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <h1 style="margin:0">📘 Tóm tắt lý thuyết Vật lí 12</h1>
          <input id="th-q" type="search" placeholder="Tìm nhanh (VD: Boyle, Lenz, phóng xạ...)" value="${query.replace(/"/g, '&quot;')}" style="padding:8px 12px;border:1px solid var(--line);border-radius:10px;min-width:260px;font:inherit">
        </div>
        <div class="th-layout">
          <aside class="card toc">
            <div style="font-weight:700;margin-bottom:6px">Mục lục</div>
            ${filtered.map(ch => `
              <a class="ch" href="javascript:void(0)" data-go="${ch.id}">${ch.title}</a>
              ${ch.sections.map(s => `<a href="javascript:void(0)" data-go="${s.id}" style="padding-left:14px">${s.title}</a>`).join('')}
            `).join('')}
          </aside>
          <div>
            ${filtered.length ? filtered.map(ch => `
              <section class="th-ch" id="${ch.id}">
                <h2>${ch.title}</h2>
                ${ch.sections.map(s => `
                  <article class="th-sec" id="${s.id}">
                    <h3>${s.title}</h3>
                    ${s.html}
                  </article>
                `).join('')}
              </section>
            `).join('') : '<div class="card">Không tìm thấy mục nào khớp từ khoá.</div>'}
          </div>
        </div>
      `;
      renderMath(app);

      const inp = $('#th-q');
      inp.oninput = () => {
        query = inp.value;
        const pos = inp.selectionStart;
        render();
        const ni = $('#th-q');
        ni.focus(); ni.setSelectionRange(pos, pos);
      };
      app.querySelectorAll('[data-go]').forEach(a => {
        a.onclick = () => {
          const el = document.getElementById(a.dataset.go);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
      });
    }
    render();
  }

  // ==================== QUICK QUIZ ====================
  function viewQuiz() {
    const bank = window.QUIZ || [];
    let topic = 'nhiet';
    let count = 10;
    let session = null; // { qs, idx, picks, done }

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function start(customQs) {
      const pool = customQs || shuffle(bank.filter(q => topic === 'all' || q.t === topic)).slice(0, count);
      session = { qs: pool, idx: 0, picks: Array(pool.length).fill(null), done: false };
      render();
    }

    function renderSetup() {
      const avail = bank.filter(q => topic === 'all' || q.t === topic).length;
      app.innerHTML = `
        <h1>⚡ Trắc nghiệm ôn nhanh theo chuyên đề</h1>
        <div class="card">
          <p class="muted" style="margin-top:0">Chọn chuyên đề và số câu muốn luyện. Mỗi câu sẽ được chấm ngay kèm giải thích để nhớ lâu.</p>
          <div style="margin-bottom:14px">
            <div style="font-weight:600;margin-bottom:6px">1. Chọn phần kiến thức:</div>
            <div class="seg">
              ${TOPICS.map(t => {
                const cnt = bank.filter(q => t.id === 'all' || q.t === t.id).length;
                return `<button type="button" class="${topic === t.id ? 'on' : ''}" data-qtp="${t.id}">${t.name} (${cnt})</button>`;
              }).join('')}
            </div>
          </div>
          <div style="margin-bottom:18px">
            <div style="font-weight:600;margin-bottom:6px">2. Số câu hỏi (có sẵn ${avail} câu):</div>
            <div class="seg">
              ${[10, 20, 30, 50].filter(n => n < avail).map(n => `<button type="button" class="${count === n ? 'on' : ''}" data-qcn="${n}">${n} câu</button>`).join('')}
              <button type="button" class="${count === 999 || count >= avail ? 'on' : ''}" data-qcn="999">Tất cả (${avail})</button>
            </div>
          </div>
          <button type="button" class="btn pri" id="qz-start">Bắt đầu ôn nhanh →</button>
        </div>
      `;
      app.querySelectorAll('[data-qtp]').forEach(b => b.onclick = () => { topic = b.dataset.qtp; render(); });
      app.querySelectorAll('[data-qcn]').forEach(b => b.onclick = () => { count = +b.dataset.qcn; render(); });
      $('#qz-start').onclick = () => start();
    }

    function renderPlay() {
      const { qs, idx, picks } = session;
      const q = qs[idx];
      const pick = picks[idx];
      const L = ['A', 'B', 'C', 'D'];
      const correctSoFar = picks.filter((p, i) => p !== null && p === qs[i].a).length;

      app.innerHTML = `
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h1 style="margin:0">⚡ Ôn nhanh: ${TOPIC_MAP[topic]}</h1>
          <button type="button" class="btn sm" id="qz-exit">Đổi chuyên đề</button>
        </div>
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <span>Câu <b>${idx + 1} / ${qs.length}</b> · <span class="pill">${TOPIC_MAP[q.t]}</span></span>
            <span class="pill ok">Đúng: ${correctSoFar}</span>
          </div>
          <div class="progress-dots">
            ${qs.map((item, i) => {
              let cls = i === idx ? 'cur' : '';
              if (picks[i] !== null) cls += picks[i] === item.a ? ' ok' : ' bad';
              return `<i class="${cls}"></i>`;
            }).join('')}
          </div>
          <div class="qz-q"><b>Câu ${idx + 1}.</b> ${q.q}</div>
          <div class="opts">
            ${q.o.map((opt, k) => {
              let cls = 'opt';
              if (pick !== null) {
                if (k === q.a) cls += ' right';
                else if (k === pick) cls += ' wrong';
              }
              return `<div class="${cls}" data-opt="${k}"><span class="L">${L[k]}</span><div>${opt}</div></div>`;
            }).join('')}
          </div>
          ${pick !== null ? `
            <div class="qz-exp">
              <b style="color:${pick === q.a ? 'var(--ok)' : 'var(--bad)'}">${pick === q.a ? '✓ Chính xác!' : `✗ Chưa đúng (Đáp án: ${L[q.a]})`}</b><br>
              ${q.e}
            </div>
            <div class="row" style="margin-top:14px;justify-content:flex-end">
              <button type="button" class="btn pri" id="qz-next">${idx < qs.length - 1 ? 'Câu tiếp theo →' : 'Xem kết quả'}</button>
            </div>
          ` : ''}
        </div>
      `;
      renderMath(app);

      $('#qz-exit').onclick = () => { session = null; render(); };
      if (pick === null) {
        app.querySelectorAll('[data-opt]').forEach(el => {
          el.onclick = () => { session.picks[idx] = +el.dataset.opt; render(); };
        });
      } else {
        $('#qz-next').onclick = () => {
          if (idx < qs.length - 1) { session.idx++; render(); }
          else { session.done = true; render(); }
        };
      }
    }

    function renderSummary() {
      const { qs, picks } = session;
      const right = qs.filter((q, i) => picks[i] === q.a).length;
      const wrongQs = qs.filter((q, i) => picks[i] !== q.a);
      const pct = Math.round((right / qs.length) * 100);
      app.innerHTML = `
        <h1>⚡ Kết quả ôn nhanh</h1>
        <div class="card">
          <div class="result-hero">
            <div>
              <div class="muted">Số câu đúng</div>
              <div class="big-score">${right}<small> / ${qs.length}</small></div>
            </div>
            <div style="flex:1;min-width:220px">
              <div style="font-weight:700;margin-bottom:6px">Tỉ lệ chính xác: ${pct}%</div>
              <div class="bar"><i style="width:${pct}%"></i></div>
              <div class="row" style="margin-top:16px">
                ${wrongQs.length ? `<button type="button" class="btn pri" id="qz-wrong">Làm lại ${wrongQs.length} câu sai</button>` : ''}
                <button type="button" class="btn" id="qz-again">Lượt mới</button>
                <button type="button" class="btn" id="qz-back">Đổi chuyên đề</button>
              </div>
            </div>
          </div>
        </div>
      `;
      const wr = $('#qz-wrong'); if (wr) wr.onclick = () => start(wrongQs);
      $('#qz-again').onclick = () => start();
      $('#qz-back').onclick = () => { session = null; render(); };
    }

    function render() {
      if (!session) return renderSetup();
      if (session.done) return renderSummary();
      renderPlay();
    }

    keyHandler = e => {
      if (e.code === 'Enter' && session && !session.done) {
        const b = $('#qz-next'); if (b) b.click();
      }
    };
    window.addEventListener('keydown', keyHandler);
    render();
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', route);
})();
