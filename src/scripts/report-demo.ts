import Chart from 'chart.js/auto';
import type { Chart as ChartType } from 'chart.js';

type Daily = {
  date: string;
  wave: string;
  platform: string;
  impressions: number;
  clicks: number;
  spend: number;
  conversions: number;
  conv_value: number;
};
type DemoData = {
  config: {
    name: string;
    waves: { id: string; start: string; end: string; budget: number }[];
    total_budget: number;
    kpi: { metric: string; op: string; value: number }[];
    audience: { wave: string; plan: Record<string, number> };
  };
  daily: Daily[];
  adset: { audience: string; spend: number; conversions: number; impressions: number; clicks: number }[];
  findings: { title: string; content: string; date: string }[];
};

const root = document.querySelector<HTMLElement>('[data-report-demo]');
const dataEl = document.getElementById('report-demo-data');
if (root && dataEl) {
  const DATA = JSON.parse(dataEl.textContent || '{}') as DemoData;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let started = false;

  const start = () => {
    if (started) return;
    started = true;
    initReport(root, DATA, reduceMotion);
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          start();
        }
      },
      { rootMargin: '240px 0px' },
    );
    io.observe(root);
  } else {
    start();
  }
}

function initReport(root: HTMLElement, DATA: DemoData, reduceMotion: boolean) {
  const CFG = DATA.config;
  const CUR = 'NT$';
  const DAILY = DATA.daily;
  const ORDER = CFG.waves.map((w) => w.id);
  const WAVES = Object.fromEntries(CFG.waves.map((w) => [w.id, w]));
  const PLATFORMS = [...new Set(DAILY.map((r) => r.platform))];
  const DATA_THROUGH = [...DAILY.map((r) => r.date)].sort().at(-1) || '';
  const DATA_FROM = [...DAILY.map((r) => r.date)].sort()[0] || '';
  const PREV: Record<string, string> = {};
  ORDER.forEach((w, i) => {
    if (i > 0) PREV[w] = ORDER[i - 1];
  });

  let wave = ORDER[ORDER.length - 1];
  let platform = 'all';
  let sel = ['spend', 'roas'];
  let trendChart: ChartType | null = null;
  let donutChart: ChartType | null = null;
  const sparks: ChartType[] = [];

  const fmtInt = (v: number) => Math.round(v || 0).toLocaleString('en-US');
  const fmtNT = (v: number, d = 0) =>
    CUR + Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const safe = (a: number, b: number) => (b ? a / b : 0);
  const md = (s: string) => {
    const d = new Date(s);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  };
  const days = (a: string, b: string) => Math.round((+new Date(b) - +new Date(a)) / 864e5) + 1;

  const rowsOf = (w: string) =>
    DAILY.filter((r) => (w === 'all' || r.wave === w) && (platform === 'all' || r.platform === platform));

  const agg = (rows: Daily[]) => {
    const sum = (k: keyof Daily) => rows.reduce((a, r) => a + Number(r[k] || 0), 0);
    const i = sum('impressions');
    const c = sum('clicks');
    const s = sum('spend');
    const cv = sum('conversions');
    const cvv = sum('conv_value');
    const n = new Set(rows.map((r) => r.date)).size;
    return {
      i,
      c,
      s,
      cv,
      cvv,
      n,
      ds: safe(s, n),
      dcv: safe(cv, n),
      cpa: safe(s, cv),
      roas: safe(cvv, s),
    };
  };

  const seriesOf = (w: string) => {
    const m = new Map<string, { d: string; s: number; cv: number; cvv: number; c: number; i: number }>();
    rowsOf(w).forEach((r) => {
      const x = m.get(r.date) || { d: r.date, s: 0, cv: 0, cvv: 0, c: 0, i: 0 };
      x.s += r.spend;
      x.cv += r.conversions;
      x.cvv += r.conv_value;
      x.c += r.clicks;
      x.i += r.impressions;
      m.set(r.date, x);
    });
    return [...m.values()].sort((a, b) => (a.d < b.d ? -1 : 1));
  };

  const metrics = [
    { k: 'spend', lbl: '花費', c: '#2E2E2E', fmt: (v: number) => fmtNT(v), ax: (v: number) => (v >= 1000 ? `NT$${v / 1000}k` : `NT$${v}`) },
    { k: 'roas', lbl: 'ROAS（每1元帶回）', c: '#D9A91F', fmt: (v: number) => v.toFixed(2), ax: (v: number) => String(v) },
    { k: 'conversions', lbl: '購買', c: '#2E9E6A', fmt: (v: number) => fmtInt(v), ax: (v: number) => String(v) },
    { k: 'cpa', lbl: 'CPA（每筆成本）', c: '#C77D3A', fmt: (v: number) => fmtNT(v), ax: (v: number) => `NT$${v}` },
    { k: 'clicks', lbl: '點擊', c: '#5B7FD6', fmt: (v: number) => fmtInt(v), ax: (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)) },
  ];

  const dayVal = (r: { s: number; cv: number; cvv: number; c: number; i: number }, k: string) => {
    if (k === 'spend') return r.s;
    if (k === 'conversions') return r.cv;
    if (k === 'clicks') return r.c;
    if (k === 'cpa') return safe(r.s, r.cv);
    if (k === 'roas') return safe(r.cvv, r.s);
    return 0;
  };

  const countUp = (el: HTMLElement, to: number, format: (v: number) => string) => {
    if (reduceMotion) {
      el.textContent = format(to);
      return;
    }
    const start = performance.now();
    const dur = 700;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - (1 - t) ** 3;
      el.textContent = format(to * eased);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const waveSeg = root.querySelector('[data-wave-seg]')!;
  const platSeg = root.querySelector('[data-plat-seg]')!;
  [...ORDER, 'all'].forEach((w) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.w = w;
    if (w === 'all') {
      b.innerHTML = `<span class="t">全部波段</span><span class="d">${md(DATA_FROM)}–${md(DATA_THROUGH)}</span>`;
    } else {
      const W = WAVES[w];
      const live = w === ORDER[ORDER.length - 1] && DATA_THROUGH < W.end;
      b.innerHTML = `<span class="t">${w}${live ? '<span class="rd-live-tag">執行中</span>' : ''}</span><span class="d">${md(W.start)}–${live ? '執行中' : md(W.end)}</span>`;
    }
    b.addEventListener('click', () => {
      wave = w;
      render();
      b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    });
    waveSeg.appendChild(b);
  });
  [['all', '全平台'], ...PLATFORMS.map((p) => [p, p])].forEach(([k, l]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.p = k;
    b.innerHTML = `<span class="t">${l}</span>`;
    b.addEventListener('click', () => {
      platform = k;
      render();
      renderAudience();
      renderWaveTable();
      b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    });
    platSeg.appendChild(b);
  });

  const chipsEl = root.querySelector('[data-chips]')!;
  const renderChips = () => {
    chipsEl.innerHTML = '';
    metrics.forEach((m) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'rd-chip' + (sel.includes(m.k) ? ' on' : '');
      b.innerHTML = `<span class="sw" style="background:${m.c}"></span>${m.lbl}`;
      b.addEventListener('click', () => {
        if (sel.includes(m.k)) {
          if (sel.length > 1) sel = sel.filter((x) => x !== m.k);
        } else {
          sel = [...sel, m.k].slice(-2);
        }
        renderChips();
        renderTrend();
      });
      chipsEl.appendChild(b);
    });
  };

  const renderKPI = () => {
    sparks.forEach((c) => c.destroy());
    sparks.length = 0;
    const a = agg(rowsOf(wave));
    const prevId = PREV[wave];
    const p = prevId ? agg(rowsOf(prevId)) : null;
    const note = root.querySelector('[data-cmp-note]')!;
    note.textContent = p
      ? `比較基準：vs 上一波段（${prevId}，日均）`
      : wave === 'all'
        ? '全部波段累計，不做前期比較'
        : '首波段，無前期可比較';

    const budget = wave === 'all' ? CFG.total_budget : WAVES[wave].budget;
    const progress = budget ? a.s / budget : 0;
    const W = wave === 'all' ? null : WAVES[wave];
    const live = !!(W && DATA_THROUGH < W.end);
    const elapsed = W ? Math.min(days(W.start, DATA_THROUGH), days(W.start, W.end)) : 0;
    const totalDays = W ? days(W.start, W.end) : 0;

    const cards = [
      {
        key: 'spend',
        lbl: '花費',
        value: a.s,
        format: (v: number) => fmtNT(v),
        cmp: p ? a.ds : null,
        prev: p ? p.ds : null,
        good: 'neutral',
        extra: `<div class="rd-prog"><div class="rd-bar"><span style="width:${Math.min(progress, 1) * 100}%"></span>${
          live ? `<i style="left:calc(${((elapsed / totalDays) * 100).toFixed(1)}% - 1px)"></i>` : ''
        }</div><div class="rd-prog-row"><span>預算達成 <b>${(progress * 100).toFixed(1)}%</b> / ${fmtNT(budget)}</span>${
          live ? `<span>走期 <b>${elapsed}/${totalDays}</b> 天</span>` : ''
        }</div></div>`,
      },
      {
        key: 'roas',
        lbl: 'ROAS（每花 1 元，帶回多少營收）',
        value: a.roas,
        format: (v: number) => v.toFixed(2),
        cmp: a.roas,
        prev: p ? p.roas : null,
        good: 'up',
        badge: a.roas >= 4 ? '✓ 目標 ≥ 4' : '目標 ≥ 4',
        ok: a.roas >= 4,
      },
      {
        key: 'cv',
        lbl: '購買',
        value: a.cv,
        format: (v: number) => fmtInt(v),
        cmp: p ? a.dcv : null,
        prev: p ? p.dcv : null,
        good: 'up',
      },
      {
        key: 'cpa',
        lbl: 'CPA（平均一筆購買的廣告成本）',
        value: a.cpa,
        format: (v: number) => fmtNT(v),
        cmp: a.cpa,
        prev: p ? p.cpa : null,
        good: 'down',
        badge: a.cpa <= 500 ? '✓ 目標 ≤ NT$500' : '目標 ≤ NT$500',
        ok: a.cpa <= 500,
      },
    ];

    const plain = root.querySelector('[data-plain-summary]');
    if (plain) {
      const scope = `${wave === 'all' ? '全部波段' : wave}｜${platform === 'all' ? '全平台' : platform}`;
      plain.innerHTML = `<h3>這些數字在說什麼</h3>
        <p>目前看的是 <b>${scope}</b> 的示意數據。這段期間廣告花了 <b>${fmtNT(a.s)}</b>，帶來 <b>${fmtInt(a.cv)}</b> 筆購買。</p>
        <p><b>ROAS ${a.roas.toFixed(2)}</b> 的意思是：每花 1 元廣告，大約帶回 ${a.roas.toFixed(2)} 元營收。</p>
        <p><b>CPA ${fmtNT(a.cpa)}</b> 的意思是：平均每一筆購買，大約花了這麼多廣告費。</p>`;
    }

    const box = root.querySelector('[data-kpis]')!;
    box.innerHTML = '';
    cards.forEach((card) => {
      const el = document.createElement('article');
      el.className = 'rd-card rd-kpi';
      const delta = deltaHTML(card.cmp, card.prev, card.good);
      el.innerHTML = `<div class="rd-kpi-h"><span>${card.lbl}</span></div><div class="rd-kpi-badge">${
        card.badge ? `<span class="rd-badge ${card.ok ? 'ok' : 'ng'}">${card.badge}</span>` : '<span class="rd-badge rd-badge-slot" aria-hidden="true">目標</span>'
      }</div><div class="rd-kpi-v" data-count></div><div class="rd-kpi-mid">${card.extra || '<div class="rd-spark"><canvas></canvas></div>'}</div><div class="rd-kpi-sub">${delta}</div>`;
      box.appendChild(el);
      const valueEl = el.querySelector<HTMLElement>('[data-count]')!;
      countUp(valueEl, card.value, card.format);
      if (card.key !== 'spend') {
        const rows = seriesOf(wave);
        const canvas = el.querySelector('canvas')!;
        sparks.push(
          new Chart(canvas, {
            type: 'line',
            data: {
              labels: rows.map((r) => r.d),
              datasets: [
                {
                  data: rows.map((r) => dayVal(r, card.key === 'cv' ? 'conversions' : card.key)),
                  borderColor: '#2E2E2E',
                  borderWidth: 1.8,
                  tension: 0.4,
                  pointRadius: 0,
                  fill: true,
                  backgroundColor: 'rgba(242,201,76,.22)',
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              animation: reduceMotion ? false : { duration: 700 },
              events: [],
              plugins: { legend: { display: false }, tooltip: { enabled: false } },
              scales: { x: { display: false }, y: { display: false, grace: '8%' } },
            },
          }),
        );
      }
    });
  };

  const deltaHTML = (cur: number | null, prev: number | null, good: string) => {
    if (cur == null || prev == null || !isFinite(prev) || prev === 0) return '<span class="rd-delta na">— 無前期</span>';
    const d = (cur - prev) / prev;
    const up = d >= 0;
    const cls = good === 'down' ? (up ? 'bad' : 'good') : good === 'neutral' ? 'na' : up ? 'good' : 'bad';
    return `<span class="rd-delta ${cls}">${up ? '▲' : '▼'} ${Math.abs(d * 100).toFixed(1)}% vs 上一波段</span>`;
  };

  const renderTrend = () => {
    const rows = seriesOf(wave);
    const canvas = root.querySelector<HTMLCanvasElement>('[data-trend]')!;
    const datasets = sel.map((k, idx) => {
      const m = metrics.find((x) => x.k === k)!;
      return {
        label: m.lbl,
        data: rows.map((r) => dayVal(r, k)),
        borderColor: m.c,
        backgroundColor: m.c + '22',
        fill: true,
        tension: 0.38,
        borderWidth: 2.4,
        pointRadius: 2.5,
        yAxisID: idx === 0 ? 'y' : 'y1',
      };
    });
    const axis = (idx: number, pos: 'left' | 'right') => {
      const k = sel[idx];
      if (!k) return { display: false };
      const m = metrics.find((x) => x.k === k)!;
      return {
        position: pos,
        beginAtZero: true,
        grid: { display: pos === 'left', color: '#F0F0EC' },
        ticks: { color: m.c, callback: m.ax },
        title: { display: true, text: m.lbl, color: m.c },
      };
    };
    trendChart?.destroy();
    trendChart = new Chart(canvas, {
      type: 'line',
      data: { labels: rows.map((r) => md(r.d)), datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: reduceMotion ? false : { duration: 800 },
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: axis(0, 'left'),
          y1: axis(1, 'right'),
        },
      },
    });
    const hint = root.querySelector('[data-trend-hint]')!;
    hint.textContent = `每日數據｜${wave === 'all' ? '全部波段' : wave}｜${platform === 'all' ? '全平台' : platform}｜最多選擇 2 項指標`;
  };

  const renderFinding = () => {
    const hint = root.querySelector('[data-finding-hint]')!;
    hint.textContent = `截至 ${DATA_THROUGH.replace(/-/g, '/')}｜Wave3 全平台示意洞察`;
    const list = root.querySelector('[data-finding]')!;
    list.innerHTML = DATA.findings
      .map((f, i) => `<li><span>${i + 1}</span><div><b>${f.title}</b><p>${f.content}</p></div></li>`)
      .join('');
    const last = ORDER[ORDER.length - 1];
    const W = WAVES[last];
    const a = agg(DAILY.filter((r) => r.wave === last));
    const tot = days(W.start, W.end);
    const elapsed = Math.min(days(W.start, DATA_THROUGH), tot);
    const remain = W.budget - a.s;
    const left = Math.max(tot - elapsed, 0);
    const stats = root.querySelector('[data-fstats]');
    if (stats) {
      stats.innerHTML = `<div><span>剩餘預算</span><b>${fmtNT(remain)}</b></div><div><span>剩餘天數需日均</span><b>${left ? fmtNT(remain / left) : '—'}</b></div><div><span>剩餘走期</span><b>${left} 天</b></div>`;
    }
  };

  const renderAudience = () => {
    const g: Record<string, number> = {};
    DATA.adset.forEach((r) => {
      g[r.audience] = (g[r.audience] || 0) + r.spend;
    });
    const keys = Object.keys(g).sort((a, b) => g[b] - g[a]);
    const tot = keys.reduce((a, k) => a + g[k], 0);
    const plan = CFG.audience.plan;
    const colors = ['#2E2E2E', '#F2C94C', '#7A7A75'];
    root.querySelector('[data-aud-hint]')!.textContent = 'Wave3｜實際花費佔比 vs 規劃配比';
    root.querySelector('[data-donut-c]')!.textContent = fmtNT(tot);
    root.querySelector('[data-split]')!.innerHTML = keys
      .map((k, i) => {
        const sh = tot ? g[k] / tot : 0;
        const planned = plan[k] || 0;
        const d = (sh - planned) * 100;
        return `<div class="rd-split-it"><span class="sq" style="background:${colors[i]}"></span><span>${k}<small>規劃 ${(planned * 100).toFixed(0)}%</small></span><b>${(sh * 100).toFixed(1)}%<small>${d >= 0 ? '+' : ''}${d.toFixed(1)} pt</small></b></div>`;
      })
      .join('');
    const canvas = root.querySelector<HTMLCanvasElement>('[data-donut]');
    if (!canvas) return;
    donutChart?.destroy();
    donutChart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: keys,
        datasets: [
          { data: keys.map((k) => g[k]), backgroundColor: colors, borderWidth: 0 },
          { data: keys.map((k) => (plan[k] || 0) * 100), backgroundColor: ['#CFCFCA', '#F7E3A3', '#E4E2DC'], borderWidth: 0 },
        ],
      },
      options: {
        cutout: '68%',
        animation: reduceMotion ? false : { duration: 800 },
        plugins: { legend: { display: false } },
      },
    });
  };

  const renderWaveTable = () => {
    const table = root.querySelector('[data-wave-tbl]')!;
    const rows = ORDER.map((w) => {
      const a = agg(DAILY.filter((r) => r.wave === w && (platform === 'all' || r.platform === platform)));
      const W = WAVES[w];
      const end = DATA_THROUGH < W.end ? DATA_THROUGH : W.end;
      return `<tr><td>${w}</td><td>${md(W.start)}–${md(end)}</td><td>${fmtNT(a.s)}</td><td>${fmtInt(a.cv)}</td><td>${fmtNT(a.cpa)}</td><td>${a.roas.toFixed(2)}</td></tr>`;
    }).join('');
    table.innerHTML = `<thead><tr><th>波段</th><th>期間</th><th>花費</th><th>購買</th><th>CPA（每筆成本）</th><th>ROAS（每1元帶回）</th></tr></thead><tbody>${rows}</tbody>`;
  };

  const render = () => {
    waveSeg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', (b as HTMLButtonElement).dataset.w === wave));
    platSeg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', (b as HTMLButtonElement).dataset.p === platform));
    renderKPI();
    renderTrend();
  };

  const updated = root.querySelector('.rd-updated');
  if (updated) updated.textContent = DATA_THROUGH.replace(/-/g, '/');

  renderChips();
  renderFinding();
  renderWaveTable();
  render();

  const trendCanvas = root.querySelector('[data-trend]');
  if (trendCanvas && 'IntersectionObserver' in window) {
    const trendIo = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trendIo.disconnect();
          renderTrend();
        }
      },
      { threshold: 0.35 },
    );
    trendIo.observe(trendCanvas);
  }

  const more = root.querySelector('.rd-more');
  more?.addEventListener('toggle', () => {
    if ((more as HTMLDetailsElement).open) {
      renderAudience();
      donutChart?.resize();
    }
  });
}
