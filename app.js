import { BAN_XOAY } from './data/ban-xoay.js';
import {
  DIA_CHI,
  KHUNG_GIO,
  KHUNG_GIO_NGAN,
  NAP_TY_KINH,
  calcTyNgoLinhQuy,
  hourToChi
} from './data/ty-ngo.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const OUTER_R = 248;
const INNER_R = 88;
const NUM_R = 229;
const LABEL_R = 154;
const AUTO_INTERVAL_MS = 3800;

const FACTOR_ORDER = [
  'Phong',
  'Hàn',
  'Thử',
  'Thấp',
  'Táo',
  'Nhiệt',
  'Hoả Độc',
  'Khí Hư',
  'Dương Hư',
  'Âm Hư',
  'Huyết Hư',
  'Đàm',
  'Khí Trệ',
  'Huyết Ứ',
  'Thuỷ Đình',
  'Thực Tích'
];

// Toàn bộ dữ liệu phẳng để phục vụ Tra ngược
const ALL_ENTRIES = BAN_XOAY.flatMap((ban) =>
  ban.muc.map((muc, index) => ({
    banId: ban.id,
    banTen: ban.ten,
    banNgan: ban.ngan,
    index,
    muc
  }))
);

function getEffectiveNow() {
  const now = new Date();
  const chi = hourToChi(now.getHours());
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // Từ 23:00 trở đi tính vào giờ Tý của ngày mới theo phép Can Chi cổ truyền
  if (now.getHours() === 23) {
    date.setDate(date.getDate() + 1);
  }
  return { date, chi };
}

function toDateInputValue(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function sameDate(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

const initialNow = getEffectiveNow();

const state = {
  mode: 'disease', // 'disease' | 'ty-ngo'
  wheelId: BAN_XOAY[0].id,
  activeIndex: 0,
  view: 'wheel', // 'wheel' | 'list' | 'reverse'
  listGroup: 'Tất cả',
  rotation: 0,
  autoPlay: false,
  autoTimer: null,
  rev: {
    search: '',
    wheelId: 'all',
    axis: 'tangPhu', // 'tangPhu' | 'lucKinh'
    row: null,
    factors: [],
    sign: null
  },
  tyNgo: {
    date: initialNow.date,
    hourChi: initialNow.chi,
    rotation: -initialNow.chi * 30
  }
};

// Elements
const els = {
  wheelSelect: document.getElementById('wheel-select'),
  btnQuickTyNgo: document.getElementById('btn-quick-tyngo'),
  wheelDesc: document.getElementById('wheel-desc'),
  viewTabs: Array.from(document.querySelectorAll('.view-tab')),
  panels: {
    wheel: document.getElementById('panel-wheel'),
    list: document.getElementById('panel-list'),
    reverse: document.getElementById('panel-reverse')
  },
  wheelWrap: document.getElementById('wheel-interactive'),
  wheelSvg: document.getElementById('wheel-svg'),
  hubNum: document.getElementById('hub-num'),
  hubTitle: document.getElementById('hub-title'),
  hubSub: document.getElementById('hub-sub'),
  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  btnAuto: document.getElementById('btn-auto'),
  autoIcon: document.getElementById('auto-icon'),
  autoLabel: document.getElementById('auto-label'),
  wheelCounter: document.getElementById('wheel-counter'),
  detailWheel: document.getElementById('detail-wheel'),
  detailList: document.getElementById('detail-list'),
  listGroupChips: document.getElementById('list-group-chips'),
  selectorList: document.getElementById('selector-list'),
  revSearch: document.getElementById('rev-search'),
  revWheel: document.getElementById('rev-wheel'),
  revAxis: document.getElementById('rev-axis'),
  revClear: document.getElementById('rev-clear'),
  revActiveFilters: document.getElementById('rev-active-filters'),
  matrixThead: document.getElementById('matrix-thead'),
  matrixTbody: document.getElementById('matrix-tbody'),
  revCount: document.getElementById('rev-count'),
  revResults: document.getElementById('rev-results'),
  viewTabsContainer: document.getElementById('view-tabs'),
  panelTyNgo: document.getElementById('panel-tyngo'),
  tnPrevDay: document.getElementById('tn-prev-day'),
  tnNextDay: document.getElementById('tn-next-day'),
  tnDate: document.getElementById('tn-date'),
  tnDayCanChi: document.getElementById('tn-day-canchi'),
  tnPrevHour: document.getElementById('tn-prev-hour'),
  tnNextHour: document.getElementById('tn-next-hour'),
  tnHourRange: document.getElementById('tn-hour-range'),
  tnHourCanChi: document.getElementById('tn-hour-canchi'),
  tnLiveBadge: document.getElementById('tn-live-badge'),
  tnNow: document.getElementById('tn-now'),
  tnWheelWrap: document.getElementById('tn-wheel-wrap'),
  tnWheelSvg: document.getElementById('tn-wheel-svg'),
  tnHubChi: document.getElementById('tn-hub-chi'),
  tnHubPoint: document.getElementById('tn-hub-point'),
  tnHubMeridian: document.getElementById('tn-hub-meridian'),
  tnDetail: document.getElementById('tn-detail'),
  tnScheduleTbody: document.getElementById('tn-schedule-tbody')
};

// Utilities
function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function normVi(str) {
  return String(str ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .trim();
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function currentWheel() {
  return BAN_XOAY.find((b) => b.id === state.wheelId) ?? BAN_XOAY[0];
}

function currentItem() {
  const wheel = currentWheel();
  return wheel.muc[state.activeIndex] ?? wheel.muc[0];
}

function shortestAngle(fromDeg, targetModDeg) {
  const norm = ((targetModDeg - fromDeg) % 360 + 540) % 360 - 180;
  return fromDeg + norm;
}

function polarToXY(r, degClockwiseFromTop) {
  const rad = ((degClockwiseFromTop - 90) * Math.PI) / 180;
  return [r * Math.cos(rad), r * Math.sin(rad)];
}

function wedgePath(rIn, rOut, aStart, aEnd) {
  const [x1, y1] = polarToXY(rOut, aStart);
  const [x2, y2] = polarToXY(rOut, aEnd);
  const [x3, y3] = polarToXY(rIn, aEnd);
  const [x4, y4] = polarToXY(rIn, aStart);
  const large = aEnd - aStart > 180 ? 1 : 0;
  return [
    `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `A ${rOut} ${rOut} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `A ${rIn} ${rIn} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    'Z'
  ].join(' ');
}

function splitLabelLines(name) {
  const cleaned = name.replace(/^Ngoại Cảm\s+/i, '').replace(/^Tỳ Khí Hư Nhược$/i, 'Tỳ Khí Hư');
  const words = cleaned.split(/\s+/);
  if (cleaned.length <= 13 || words.length <= 2) {
    return [cleaned];
  }
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

// Helper: build grouped <optgroup> HTML for 18 wheels
function buildGroupedWheelOptions(includeTyNgo = false) {
  const order = ['Nền tảng', 'Theo khoa', 'Kinh phương', 'Cấp cứu', 'Theo thời', 'Tây y'];
  const groups = new Map();
  order.forEach((k) => groups.set(k, []));
  BAN_XOAY.forEach((b) => {
    const key = b.nhomBan || 'Khác';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ id: b.id, ten: `${b.ten} (${b.muc.length})` });
  });
  if (includeTyNgo) {
    groups.get('Theo thời').push({ id: 'ty-ngo', ten: 'Tý Ngọ, Linh Quy (120/120)' });
  }
  return [...groups.entries()]
    .filter(([, list]) => list.length > 0)
    .map(
      ([label, list]) => `
        <optgroup label="${esc(label)}">
          ${list.map((w) => `<option value="${esc(w.id)}">${esc(w.ten)}</option>`).join('')}
        </optgroup>
      `
    )
    .join('');
}

function initWheelSelector() {
  els.wheelSelect.innerHTML = buildGroupedWheelOptions(true);
  els.wheelSelect.addEventListener('change', () => {
    stopAutoPlay();
    if (els.wheelSelect.value === 'ty-ngo') {
      selectTyNgoMode();
    } else {
      selectWheel(els.wheelSelect.value, 0);
    }
  });
  els.btnQuickTyNgo.addEventListener('click', () => {
    stopAutoPlay();
    selectTyNgoMode();
  });
}

function renderWheelPills() {
  els.wheelSelect.value = state.mode === 'ty-ngo' ? 'ty-ngo' : state.wheelId;
  els.btnQuickTyNgo.setAttribute('aria-pressed', state.mode === 'ty-ngo' ? 'true' : 'false');
}

function selectTyNgoMode() {
  state.mode = 'ty-ngo';
  renderWheelPills();
  els.viewTabsContainer.hidden = true;
  Object.values(els.panels).forEach((p) => {
    p.hidden = true;
  });
  els.panelTyNgo.hidden = false;
  els.wheelDesc.textContent =
    'Tý Ngọ, Linh Quy: Tra giờ mở huyệt theo ngày/giờ Can Chi — kết hợp Tý Ngọ Lưu Chú (12 kinh) và Linh Quy Bát Pháp (8 huyệt kỳ kinh).';
  renderTyNgoWheelSvg();
  renderTyNgoState();
}

function selectWheel(wheelId, index = 0) {
  state.mode = 'disease';
  state.wheelId = wheelId;
  state.activeIndex = index;
  state.listGroup = 'Tất cả';
  const wheel = currentWheel();
  const step = 360 / wheel.muc.length;
  state.rotation = -index * step;

  els.viewTabsContainer.hidden = false;
  els.panelTyNgo.hidden = true;
  Object.entries(els.panels).forEach(([key, panel]) => {
    panel.hidden = key !== state.view;
  });

  renderWheelPills();
  els.wheelDesc.textContent = `${wheel.ten}: ${wheel.moTa} (${wheel.muc.length} thể bệnh mẫu)`;
  renderWheelSvg();
  syncActiveDisplay();
  renderListView();
}

// Render Interactive Rotating SVG Wheel
function renderWheelSvg() {
  const wheel = currentWheel();
  const items = wheel.muc;
  const n = items.length;
  const step = 360 / n;
  const groupPalette = ['#FFFFFF', '#F5EFE5', '#ECE3D4', '#F8F2E7'];
  const groups = [...new Set(items.map((m) => m.nhom))];

  els.wheelSvg.innerHTML = '';

  // Outer brass ring
  const outerBorder = document.createElementNS(SVG_NS, 'circle');
  outerBorder.setAttribute('r', String(OUTER_R + 6));
  outerBorder.setAttribute('fill', '#EFE6D7');
  outerBorder.setAttribute('stroke', '#C8B59B');
  outerBorder.setAttribute('stroke-width', '2');
  els.wheelSvg.appendChild(outerBorder);

  items.forEach((item, i) => {
    const start = i * step - step / 2;
    const end = i * step + step / 2;
    const mid = i * step;
    const gIndex = groups.indexOf(item.nhom);
    const fill = groupPalette[gIndex % groupPalette.length];

    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'wheel-slice');
    g.setAttribute('data-index', String(i));

    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('class', 'slice-bg');
    path.setAttribute('d', wedgePath(INNER_R, OUTER_R, start, end));
    path.setAttribute('fill', fill);
    path.setAttribute('stroke', '#D4C6B0');
    path.setAttribute('stroke-width', '1.4');
    g.appendChild(path);

    // Number badge near rim
    const [nx, ny] = polarToXY(NUM_R, mid);
    const num = document.createElementNS(SVG_NS, 'text');
    num.setAttribute('class', 'slice-num');
    num.setAttribute('x', nx.toFixed(1));
    num.setAttribute('y', ny.toFixed(1));
    num.setAttribute('text-anchor', 'middle');
    num.setAttribute('dominant-baseline', 'central');
    num.setAttribute('data-mid', String(mid));
    num.setAttribute('data-x', nx.toFixed(1));
    num.setAttribute('data-y', ny.toFixed(1));
    num.textContent = pad2(i + 1);
    g.appendChild(num);

    // Radial readable label (auto-wrapped to 2 short lines, never collides with rim numbers)
    const [lx, ly] = polarToXY(LABEL_R, mid);
    const lines = splitLabelLines(item.ten);
    const fontSize = lines.length > 1 ? 10.6 : n <= 8 ? 12 : 11.2;
    const label = document.createElementNS(SVG_NS, 'text');
    label.setAttribute('class', 'slice-label');
    label.setAttribute('font-size', String(fontSize));
    label.setAttribute('x', lx.toFixed(1));
    label.setAttribute('y', ly.toFixed(1));
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('dominant-baseline', 'central');
    label.setAttribute('data-mid', String(mid));
    label.setAttribute('data-x', lx.toFixed(1));
    label.setAttribute('data-y', ly.toFixed(1));
    if (lines.length === 1) {
      label.textContent = lines[0];
    } else {
      lines.forEach((line, li) => {
        const tspan = document.createElementNS(SVG_NS, 'tspan');
        tspan.setAttribute('x', lx.toFixed(1));
        tspan.setAttribute('dy', li === 0 ? '-0.55em' : '1.15em');
        tspan.textContent = line;
        label.appendChild(tspan);
      });
    }
    g.appendChild(label);

    els.wheelSvg.appendChild(g);
  });

  // Inner decorative ring
  const innerRing = document.createElementNS(SVG_NS, 'circle');
  innerRing.setAttribute('r', String(INNER_R));
  innerRing.setAttribute('fill', 'none');
  innerRing.setAttribute('stroke', '#8B3A2B');
  innerRing.setAttribute('stroke-width', '2');
  els.wheelSvg.appendChild(innerRing);

  // Tick marks between rim and slices
  const rimLine = document.createElementNS(SVG_NS, 'circle');
  rimLine.setAttribute('r', String(OUTER_R));
  rimLine.setAttribute('fill', 'none');
  rimLine.setAttribute('stroke', '#BFA98B');
  rimLine.setAttribute('stroke-width', '1.5');
  els.wheelSvg.appendChild(rimLine);

  applyWheelTransform();
  updateSliceVisualState();
}

function applyWheelTransform() {
  els.wheelSvg.style.transform = `rotate(${state.rotation.toFixed(2)}deg)`;
}

function updateSliceVisualState() {
  const wheel = currentWheel();
  const n = wheel.muc.length;
  const groups = [...new Set(wheel.muc.map((m) => m.nhom))];
  const groupPalette = ['#FFFFFF', '#F5EFE5', '#ECE3D4', '#F8F2E7'];

  els.wheelSvg.querySelectorAll('.wheel-slice').forEach((g) => {
    const i = Number(g.dataset.index);
    const isActive = i === state.activeIndex;
    const item = wheel.muc[i];
    const fill = isActive ? '#8B3A2B' : groupPalette[groups.indexOf(item.nhom) % groupPalette.length];

    const path = g.querySelector('.slice-bg');
    path.setAttribute('fill', fill);
    path.setAttribute('stroke', isActive ? '#632419' : '#D4C6B0');
    path.setAttribute('stroke-width', isActive ? '2' : '1.4');

    const num = g.querySelector('.slice-num');
    num.classList.toggle('slice-num--active', isActive);
    // Giữ số luôn đứng thẳng trên màn hình
    const nx = num.getAttribute('data-x');
    const ny = num.getAttribute('data-y');
    num.setAttribute('transform', `rotate(${(-state.rotation).toFixed(1)} ${nx} ${ny})`);

    const label = g.querySelector('.slice-label');
    label.classList.toggle('slice-label--active', isActive);
    // Xoay nhãn dọc theo bán kính và tự lật 180° khi ở nửa trái để MỌI ô luôn đọc thuận từ trái sang phải
    const mid = Number(label.getAttribute('data-mid'));
    const screenAngle = ((mid + state.rotation) % 360 + 360) % 360;
    let radialRot = mid - 90;
    if (screenAngle > 180) {
      radialRot += 180;
    }
    const lx = label.getAttribute('data-x');
    const ly = label.getAttribute('data-y');
    label.setAttribute('transform', `rotate(${radialRot.toFixed(1)} ${lx} ${ly})`);
  });

  // Update ARIA slider attributes
  els.wheelWrap.setAttribute('aria-valuemax', String(n));
  els.wheelWrap.setAttribute('aria-valuenow', String(state.activeIndex + 1));
  els.wheelWrap.setAttribute('aria-valuetext', currentItem().ten);
}

function setActiveIndex(index, snapShortest = true) {
  const wheel = currentWheel();
  const n = wheel.muc.length;
  const wrapped = ((index % n) + n) % n;
  state.activeIndex = wrapped;

  const step = 360 / n;
  const target = -wrapped * step;
  state.rotation = snapShortest ? shortestAngle(state.rotation, target) : target;

  applyWheelTransform();
  updateSliceVisualState();
  syncActiveDisplay();
  updateListSelection();
}

function syncActiveDisplay() {
  const wheel = currentWheel();
  const item = currentItem();

  els.hubNum.textContent = pad2(state.activeIndex + 1);
  els.hubTitle.textContent = item.ten;
  els.hubSub.textContent = item.phapTri;
  els.wheelCounter.textContent = `${state.activeIndex + 1} / ${wheel.muc.length}`;

  const detailHtml = renderDetailHtml(wheel, item, state.activeIndex);
  els.detailWheel.innerHTML = detailHtml;
  els.detailList.innerHTML = detailHtml;

  // Bind clickable tongue/pulse chips to jump to Reverse Lookup
  [els.detailWheel, els.detailList].forEach((container) => {
    container.querySelectorAll('[data-sign]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAutoPlay();
        jumpToReverse({ sign: btn.dataset.sign });
      });
    });
    container.querySelectorAll('[data-factor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAutoPlay();
        jumpToReverse({ factor: btn.dataset.factor });
      });
    });
  });
}

function renderDetailHtml(wheel, item, index) {
  return `
    <div class="detail-badges">
      <span class="badge badge--group">${esc(wheel.ngan)} · #${pad2(index + 1)} · ${esc(item.nhom)}</span>
      ${item.tangPhu.map((t) => `<span class="badge badge--organ">${esc(t)}</span>`).join('')}
      ${item.lucKinh.map((k) => `<span class="badge badge--meridian">${esc(k)}</span>`).join('')}
      ${item.tacNhan
        .map(
          (f) =>
            `<button type="button" class="badge badge--factor" style="cursor:pointer" data-factor="${esc(f)}" title="Tra ngược tác nhân ${esc(f)}">${esc(f)}</button>`
        )
        .join('')}
    </div>

    <h2 class="detail-title">${esc(item.ten)}</h2>
    <p class="detail-coche">${esc(item.coChe)}</p>

    <div class="phap-box">
      <span class="phap-label">Pháp trị tham khảo</span>
      <span class="phap-value">${esc(item.phapTri)}</span>
    </div>

    <section class="detail-section">
      <h3>Triệu chứng chính</h3>
      <ul class="chip-list">
        ${item.trieuChung.map((t) => `<li class="chip">${esc(t)}</li>`).join('')}
      </ul>
    </section>

    <section class="detail-section">
      <h3>Lưỡi &amp; Mạch (bấm để tra ngược)</h3>
      <div class="signs-grid">
        <div>
          <span class="signs-sub">Chất &amp; rêu lưỡi</span>
          <div class="chip-list">
            ${item.luoi
              .map(
                (l) =>
                  `<button type="button" class="chip-btn" data-sign="${esc(l)}">${esc(l)}</button>`
              )
              .join('')}
          </div>
        </div>
        <div>
          <span class="signs-sub">Mạch tượng</span>
          <div class="chip-list">
            ${item.mach
              .map(
                (m) =>
                  `<button type="button" class="chip-btn" data-sign="${esc(m)}">${esc(m)}</button>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="detail-section">
      <h3>Bài thuốc cổ phương tham khảo</h3>
      <div class="formula-list">
        ${item.baiThuoc
          .map(
            (bt) => `
              <div class="formula-card">
                <p class="formula-name">${esc(bt.ten)}</p>
                <div class="herb-pills">
                  ${bt.vi.map((v) => `<span class="herb-pill">${esc(v)}</span>`).join('')}
                </div>
              </div>
            `
          )
          .join('')}
      </div>
      <p class="no-dose-note">Bản xem mẫu cố ý không ghi liều lượng — việc gia giảm liều do thầy thuốc khám trực tiếp quyết định.</p>
    </section>

    ${
      item.luuY
        ? `<p class="detail-note"><strong>Ghi chú học tập:</strong> ${esc(item.luuY)}</p>`
        : ''
    }
  `;
}

// Drag & Click Wheel Interaction
let drag = null;

function pointerAngleDeg(event) {
  const rect = els.wheelWrap.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  return (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;
}

els.wheelWrap.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  stopAutoPlay();
  els.wheelWrap.setPointerCapture(e.pointerId);
  els.wheelWrap.classList.add('is-dragging');
  drag = {
    pointerId: e.pointerId,
    startAngle: pointerAngleDeg(e),
    prevAngle: pointerAngleDeg(e),
    startRotation: state.rotation,
    moved: 0,
    targetSlice: e.target.closest('.wheel-slice')
  };
});

els.wheelWrap.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.pointerId) return;
  const angle = pointerAngleDeg(e);
  let delta = angle - drag.prevAngle;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  drag.prevAngle = angle;
  drag.moved += Math.abs(delta);
  state.rotation += delta;
  applyWheelTransform();
  updateSliceVisualState();
});

function finishDrag(e) {
  if (!drag || (e && e.pointerId !== drag.pointerId)) return;
  const info = drag;
  drag = null;
  els.wheelWrap.classList.remove('is-dragging');

  if (info.moved < 4 && info.targetSlice) {
    setActiveIndex(Number(info.targetSlice.dataset.index));
    return;
  }

  // Snap to closest slice under 12 o'clock pointer
  const n = currentWheel().muc.length;
  const step = 360 / n;
  const rawIdx = Math.round(-state.rotation / step);
  setActiveIndex(rawIdx);
}

els.wheelWrap.addEventListener('pointerup', finishDrag);
els.wheelWrap.addEventListener('pointercancel', finishDrag);

els.wheelWrap.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault();
    stopAutoPlay();
    setActiveIndex(state.activeIndex + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    stopAutoPlay();
    setActiveIndex(state.activeIndex - 1);
  } else if (e.key === 'Home') {
    e.preventDefault();
    stopAutoPlay();
    setActiveIndex(0);
  } else if (e.key === 'End') {
    e.preventDefault();
    stopAutoPlay();
    setActiveIndex(currentWheel().muc.length - 1);
  }
});

// Prev / Next / Auto controls
els.btnPrev.addEventListener('click', () => {
  stopAutoPlay();
  setActiveIndex(state.activeIndex - 1);
});

els.btnNext.addEventListener('click', () => {
  stopAutoPlay();
  setActiveIndex(state.activeIndex + 1);
});

function updateAutoButton() {
  els.btnAuto.setAttribute('aria-pressed', String(state.autoPlay));
  els.autoLabel.textContent = state.autoPlay ? 'Đang xoay' : 'Tự hành';
  els.autoIcon.innerHTML = state.autoPlay
    ? '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'
    : '<path d="M8 5v14l11-7z"/>';
}

function startAutoPlay() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  state.autoPlay = true;
  updateAutoButton();
  clearInterval(state.autoTimer);
  state.autoTimer = window.setInterval(() => {
    if (document.hidden || state.view !== 'wheel') return;
    setActiveIndex(state.activeIndex + 1);
  }, AUTO_INTERVAL_MS);
}

function stopAutoPlay() {
  if (!state.autoPlay && !state.autoTimer) return;
  state.autoPlay = false;
  clearInterval(state.autoTimer);
  state.autoTimer = null;
  updateAutoButton();
}

els.btnAuto.addEventListener('click', () => {
  if (state.autoPlay) {
    stopAutoPlay();
  } else {
    startAutoPlay();
  }
});

// View Tabs Switcher (with keyboard ArrowLeft/Right/Home/End)
function setView(viewName, focusTab = false) {
  state.view = viewName;
  if (viewName !== 'wheel') stopAutoPlay();

  els.viewTabs.forEach((tab) => {
    const selected = tab.dataset.view === viewName;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focusTab) tab.focus();
  });

  Object.entries(els.panels).forEach(([key, panel]) => {
    panel.hidden = key !== viewName;
  });

  if (viewName === 'reverse') renderReverse();
  if (viewName === 'list') renderListView();
}

els.viewTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => setView(tab.dataset.view));
  tab.addEventListener('keydown', (e) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % els.viewTabs.length;
    if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + els.viewTabs.length) % els.viewTabs.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = els.viewTabs.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      setView(els.viewTabs[nextIdx].dataset.view, true);
    }
  });
});

// List / Selector View
function renderListView() {
  const wheel = currentWheel();
  const groups = ['Tất cả', ...new Set(wheel.muc.map((m) => m.nhom))];

  els.listGroupChips.innerHTML = groups
    .map(
      (g) => `
        <button
          type="button"
          class="group-chip"
          data-group="${esc(g)}"
          aria-pressed="${g === state.listGroup ? 'true' : 'false'}"
        >
          ${esc(g)}
        </button>
      `
    )
    .join('');

  els.listGroupChips.querySelectorAll('.group-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.listGroup = btn.dataset.group;
      renderListView();
    });
  });

  const filtered = wheel.muc
    .map((muc, index) => ({ muc, index }))
    .filter(({ muc }) => state.listGroup === 'Tất cả' || muc.nhom === state.listGroup);

  els.selectorList.innerHTML = filtered
    .map(
      ({ muc, index }) => `
        <button
          type="button"
          class="selector-item"
          role="option"
          data-index="${index}"
          aria-selected="${index === state.activeIndex ? 'true' : 'false'}"
        >
          <span class="sel-num">${pad2(index + 1)}</span>
          <span class="sel-body">
            <span class="sel-name">${esc(muc.ten)}</span>
            <span class="sel-meta">${esc(muc.tangPhu.join(', '))} · ${esc(muc.phapTri)}</span>
          </span>
        </button>
      `
    )
    .join('');

  els.selectorList.querySelectorAll('.selector-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveIndex(Number(btn.dataset.index));
    });
  });
}

function updateListSelection() {
  els.selectorList.querySelectorAll('.selector-item').forEach((btn) => {
    const selected = Number(btn.dataset.index) === state.activeIndex;
    btn.setAttribute('aria-selected', String(selected));
  });
}

// Reverse Lookup Heatmap
function initReverseControls() {
  els.revWheel.innerHTML =
    `<option value="all">Tất cả ${BAN_XOAY.length} bàn tra cứu</option>` +
    buildGroupedWheelOptions(false);

  els.revSearch.addEventListener('input', () => {
    state.rev.search = els.revSearch.value;
    renderReverse();
  });

  els.revWheel.addEventListener('change', () => {
    state.rev.wheelId = els.revWheel.value;
    renderReverse();
  });

  els.revAxis.addEventListener('change', () => {
    state.rev.axis = els.revAxis.value;
    state.rev.row = null;
    renderReverse();
  });

  els.revClear.addEventListener('click', () => {
    state.rev = {
      search: '',
      wheelId: 'all',
      axis: state.rev.axis,
      row: null,
      factors: [],
      sign: null
    };
    els.revSearch.value = '';
    els.revWheel.value = 'all';
    renderReverse();
  });
}

function jumpToReverse({ sign = null, factor = null }) {
  state.rev.row = null;
  state.rev.wheelId = 'all';
  state.rev.search = '';
  state.rev.sign = sign;
  state.rev.factors = factor ? [factor] : [];
  els.revSearch.value = '';
  els.revWheel.value = 'all';
  setView('reverse');
}

function matchEntry(entry, ignoreMatrix = false) {
  if (state.rev.wheelId !== 'all' && entry.banId !== state.rev.wheelId) return false;

  if (state.rev.sign) {
    const signs = [...entry.muc.luoi, ...entry.muc.mach];
    if (!signs.includes(state.rev.sign)) return false;
  }

  const q = normVi(state.rev.search);
  if (q) {
    const haystack = normVi(
      [
        entry.muc.ten,
        entry.muc.coChe,
        entry.muc.phapTri,
        entry.muc.trieuChung.join(' '),
        entry.muc.luoi.join(' '),
        entry.muc.mach.join(' '),
        entry.muc.tangPhu.join(' '),
        entry.muc.lucKinh.join(' '),
        entry.muc.tacNhan.join(' '),
        entry.muc.baiThuoc.map((b) => `${b.ten} ${b.vi.join(' ')}`).join(' ')
      ].join(' ')
    );
    if (!q.split(/\s+/).every((token) => haystack.includes(token))) return false;
  }

  if (ignoreMatrix) return true;

  if (state.rev.row) {
    const rows = entry.muc[state.rev.axis];
    if (!rows.includes(state.rev.row)) return false;
  }

  if (state.rev.factors.length > 0) {
    if (!state.rev.factors.every((f) => entry.muc.tacNhan.includes(f))) return false;
  }

  return true;
}

function renderReverse() {
  const baseEntries = ALL_ENTRIES.filter((e) => matchEntry(e, true));
  const axis = state.rev.axis;

  // Unique rows and columns from available data
  const rowSet = new Set();
  const colSet = new Set();
  baseEntries.forEach((e) => {
    e.muc[axis].forEach((r) => rowSet.add(r));
    e.muc.tacNhan.forEach((f) => colSet.add(f));
  });

  const rows = [...rowSet].sort((a, b) => a.localeCompare(b, 'vi'));
  const cols = FACTOR_ORDER.filter((f) => colSet.has(f));

  // Count matrix
  const counts = new Map();
  let maxCount = 1;
  baseEntries.forEach((e) => {
    e.muc[axis].forEach((r) => {
      e.muc.tacNhan.forEach((f) => {
        const key = `${r}|${f}`;
        const val = (counts.get(key) ?? 0) + 1;
        counts.set(key, val);
        if (val > maxCount) maxCount = val;
      });
    });
  });

  // Render matrix header
  els.matrixThead.innerHTML = `
    <tr>
      <th scope="col">${axis === 'tangPhu' ? 'Tạng phủ' : 'Lục kinh'}</th>
      ${cols
        .map(
          (f) => `
            <th scope="col">
              <button
                type="button"
                class="matrix-header-btn"
                data-col="${esc(f)}"
                aria-pressed="${state.rev.factors.includes(f) ? 'true' : 'false'}"
              >
                ${esc(f)}
              </button>
            </th>
          `
        )
        .join('')}
    </tr>
  `;

  // Render matrix body
  if (rows.length === 0 || cols.length === 0) {
    els.matrixTbody.innerHTML = `<tr><td colspan="${cols.length + 1}" class="matrix-empty" style="padding:20px">Không có dữ liệu khớp bộ lọc hiện tại.</td></tr>`;
  } else {
    els.matrixTbody.innerHTML = rows
      .map(
        (r) => `
          <tr>
            <th scope="row">
              <button
                type="button"
                class="matrix-header-btn"
                data-row="${esc(r)}"
                aria-pressed="${state.rev.row === r ? 'true' : 'false'}"
              >
                ${esc(r)}
              </button>
            </th>
            ${cols
              .map((f) => {
                const count = counts.get(`${r}|${f}`) ?? 0;
                if (!count) return '<td class="matrix-empty">–</td>';
                const heat = (0.12 + (count / maxCount) * 0.42).toFixed(2);
                const pressed =
                  state.rev.row === r &&
                  state.rev.factors.length === 1 &&
                  state.rev.factors[0] === f;
                return `
                  <td>
                    <button
                      type="button"
                      class="matrix-cell-btn"
                      style="--heat:${heat}"
                      data-cell-row="${esc(r)}"
                      data-cell-col="${esc(f)}"
                      aria-pressed="${pressed ? 'true' : 'false'}"
                      aria-label="${esc(r)} và ${esc(f)}: ${count} thể bệnh"
                    >
                      ${count}
                    </button>
                  </td>
                `;
              })
              .join('')}
          </tr>
        `
      )
      .join('');
  }

  // Bind matrix interactions
  els.matrixThead.querySelectorAll('[data-col]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const col = btn.dataset.col;
      state.rev.factors = state.rev.factors.includes(col)
        ? state.rev.factors.filter((f) => f !== col)
        : [...state.rev.factors, col];
      renderReverse();
    });
  });

  els.matrixTbody.querySelectorAll('[data-row]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = btn.dataset.row;
      state.rev.row = state.rev.row === row ? null : row;
      renderReverse();
    });
  });

  els.matrixTbody.querySelectorAll('[data-cell-row]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = btn.dataset.cellRow;
      const f = btn.dataset.cellCol;
      const isSame =
        state.rev.row === r && state.rev.factors.length === 1 && state.rev.factors[0] === f;
      state.rev.row = isSame ? null : r;
      state.rev.factors = isSame ? [] : [f];
      renderReverse();
    });
  });

  // Active filter tags & Clear button
  const tags = [];
  if (state.rev.row) tags.push(`${axis === 'tangPhu' ? 'Tạng phủ' : 'Lục kinh'}: ${state.rev.row}`);
  state.rev.factors.forEach((f) => tags.push(`Tác nhân: ${f}`));
  if (state.rev.sign) tags.push(`Lưỡi/Mạch: ${state.rev.sign}`);
  if (state.rev.search.trim()) tags.push(`Từ khoá: “${state.rev.search.trim()}”`);

  els.revActiveFilters.innerHTML = tags
    .map((t) => `<span class="filter-tag">${esc(t)}</span>`)
    .join('');

  const hasFilter =
    Boolean(state.rev.row) ||
    state.rev.factors.length > 0 ||
    Boolean(state.rev.sign) ||
    Boolean(state.rev.search.trim()) ||
    state.rev.wheelId !== 'all';
  els.revClear.hidden = !hasFilter;

  // Render matching cards
  const results = ALL_ENTRIES.filter((e) => matchEntry(e, false));
  els.revCount.textContent = `${results.length} thể bệnh`;

  if (!results.length) {
    els.revResults.innerHTML =
      '<div class="empty-state">Không tìm thấy thể bệnh khớp đồng thời mọi điều kiện đang chọn. Hãy thử bấm <strong>Bỏ lọc</strong> hoặc bớt một tác nhân.</div>';
    return;
  }

  els.revResults.innerHTML = results
    .map(
      (entry) => `
        <article class="result-card">
          <span class="result-wheel">${esc(entry.banTen)} · #${pad2(entry.index + 1)}</span>
          <h3>${esc(entry.muc.ten)}</h3>
          <p class="result-desc">${esc(entry.muc.tangPhu.join(', '))} · ${esc(entry.muc.tacNhan.join(', '))}</p>
          <p class="result-desc">${esc(entry.muc.trieuChung.slice(0, 3).join('; '))}</p>
          <p class="result-phap"><strong>Pháp trị:</strong> ${esc(entry.muc.phapTri)}</p>
          <button
            type="button"
            class="btn-open-wheel"
            data-open-wheel="${esc(entry.banId)}"
            data-open-index="${entry.index}"
          >
            Mở trên đĩa xoay
          </button>
        </article>
      `
    )
    .join('');

  els.revResults.querySelectorAll('.btn-open-wheel').forEach((btn) => {
    btn.addEventListener('click', () => {
      const banId = btn.dataset.openWheel;
      const idx = Number(btn.dataset.openIndex);
      selectWheel(banId, idx);
      setView('wheel');
    });
  });
}

// Tý Ngọ Lưu Chú & Linh Quy Bát Pháp Wheel
const ELEMENT_COLORS = {
  Mộc: '#ECF4EE',
  Hoả: '#FBF0EC',
  Thổ: '#F8F2E4',
  Kim: '#F3F2EF',
  Thuỷ: '#ECF2F7'
};

function renderTyNgoWheelSvg() {
  const n = 12;
  const step = 360 / n;
  els.tnWheelSvg.innerHTML = '';

  const outerBorder = document.createElementNS(SVG_NS, 'circle');
  outerBorder.setAttribute('r', String(OUTER_R + 6));
  outerBorder.setAttribute('fill', '#EFE6D7');
  outerBorder.setAttribute('stroke', '#C8B59B');
  outerBorder.setAttribute('stroke-width', '2');
  els.tnWheelSvg.appendChild(outerBorder);

  NAP_TY_KINH.forEach((entry, i) => {
    const start = i * step - step / 2;
    const end = i * step + step / 2;
    const mid = i * step;

    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'wheel-slice');
    g.setAttribute('data-chi', String(i));

    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('class', 'slice-bg');
    path.setAttribute('d', wedgePath(INNER_R, OUTER_R, start, end));
    path.setAttribute('fill', ELEMENT_COLORS[entry.nhom] || '#FFFFFF');
    path.setAttribute('stroke', '#D4C6B0');
    path.setAttribute('stroke-width', '1.4');
    g.appendChild(path);

    // Outer time range (stays upright)
    const [nx, ny] = polarToXY(228, mid);
    const num = document.createElementNS(SVG_NS, 'text');
    num.setAttribute('class', 'slice-num');
    num.setAttribute('font-size', '9.5');
    num.setAttribute('x', nx.toFixed(1));
    num.setAttribute('y', ny.toFixed(1));
    num.setAttribute('text-anchor', 'middle');
    num.setAttribute('dominant-baseline', 'central');
    num.setAttribute('data-x', nx.toFixed(1));
    num.setAttribute('data-y', ny.toFixed(1));
    num.textContent = KHUNG_GIO_NGAN[i];
    g.appendChild(num);

    // Radial label: Chi giờ + Tạng vượng (2 short lines)
    const [lx, ly] = polarToXY(156, mid);
    const label = document.createElementNS(SVG_NS, 'text');
    label.setAttribute('class', 'slice-label');
    label.setAttribute('font-size', '11');
    label.setAttribute('x', lx.toFixed(1));
    label.setAttribute('y', ly.toFixed(1));
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('dominant-baseline', 'central');
    label.setAttribute('data-mid', String(mid));
    label.setAttribute('data-x', lx.toFixed(1));
    label.setAttribute('data-y', ly.toFixed(1));

    const t1 = document.createElementNS(SVG_NS, 'tspan');
    t1.setAttribute('x', lx.toFixed(1));
    t1.setAttribute('dy', '-0.52em');
    t1.setAttribute('font-weight', '700');
    t1.textContent = DIA_CHI[i];

    const t2 = document.createElementNS(SVG_NS, 'tspan');
    t2.setAttribute('x', lx.toFixed(1));
    t2.setAttribute('dy', '1.18em');
    t2.setAttribute('font-size', '10');
    t2.textContent = entry.tang;

    label.appendChild(t1);
    label.appendChild(t2);
    g.appendChild(label);

    els.tnWheelSvg.appendChild(g);
  });

  const innerRing = document.createElementNS(SVG_NS, 'circle');
  innerRing.setAttribute('r', String(INNER_R));
  innerRing.setAttribute('fill', 'none');
  innerRing.setAttribute('stroke', '#2F5D50');
  innerRing.setAttribute('stroke-width', '2');
  els.tnWheelSvg.appendChild(innerRing);

  const rimLine = document.createElementNS(SVG_NS, 'circle');
  rimLine.setAttribute('r', String(OUTER_R));
  rimLine.setAttribute('fill', 'none');
  rimLine.setAttribute('stroke', '#BFA98B');
  rimLine.setAttribute('stroke-width', '1.5');
  els.tnWheelSvg.appendChild(rimLine);
}

function updateTyNgoVisual() {
  els.tnWheelSvg.style.transform = `rotate(${state.tyNgo.rotation.toFixed(2)}deg)`;

  els.tnWheelSvg.querySelectorAll('.wheel-slice').forEach((g) => {
    const i = Number(g.dataset.chi);
    const isActive = i === state.tyNgo.hourChi;
    const entry = NAP_TY_KINH[i];

    const path = g.querySelector('.slice-bg');
    path.setAttribute('fill', isActive ? '#2F5D50' : ELEMENT_COLORS[entry.nhom] || '#FFFFFF');
    path.setAttribute('stroke', isActive ? '#1C3B32' : '#D4C6B0');
    path.setAttribute('stroke-width', isActive ? '2' : '1.4');

    const num = g.querySelector('.slice-num');
    num.classList.toggle('slice-num--active', isActive);
    const nx = num.getAttribute('data-x');
    const ny = num.getAttribute('data-y');
    num.setAttribute('transform', `rotate(${(-state.tyNgo.rotation).toFixed(1)} ${nx} ${ny})`);

    const label = g.querySelector('.slice-label');
    label.classList.toggle('slice-label--active', isActive);
    const mid = Number(label.getAttribute('data-mid'));
    const screenAngle = ((mid + state.tyNgo.rotation) % 360 + 360) % 360;
    let radialRot = mid - 90;
    if (screenAngle > 180) radialRot += 180;
    const lx = label.getAttribute('data-x');
    const ly = label.getAttribute('data-y');
    label.setAttribute('transform', `rotate(${radialRot.toFixed(1)} ${lx} ${ly})`);
  });
}

function setTyNgoHour(chi, snapShortest = true) {
  const wrapped = ((chi % 12) + 12) % 12;
  state.tyNgo.hourChi = wrapped;
  const target = -wrapped * 30;
  state.tyNgo.rotation = snapShortest ? shortestAngle(state.tyNgo.rotation, target) : target;
  renderTyNgoState();
}

function shiftTyNgoDay(delta) {
  const d = new Date(state.tyNgo.date);
  d.setDate(d.getDate() + delta);
  state.tyNgo.date = d;
  renderTyNgoState();
}

function renderTyNgoState() {
  const info = calcTyNgoLinhQuy(state.tyNgo.date, state.tyNgo.hourChi);
  const nowInfo = getEffectiveNow();
  const isNow =
    sameDate(state.tyNgo.date, nowInfo.date) && state.tyNgo.hourChi === nowInfo.chi;

  els.tnDate.value = toDateInputValue(state.tyNgo.date);
  els.tnDayCanChi.textContent = `Ngày ${info.ngay.ten} (${info.ngay.laDuong ? 'Dương' : 'Âm'})`;
  els.tnHourRange.textContent = info.khungGio;
  els.tnHourCanChi.textContent = `Giờ ${info.gio.ten}`;
  els.tnLiveBadge.hidden = !isNow;

  const { tinhToan: t, linhQuy: lq, napTy: nt, quanChinhTrai: qct } = info;

  els.tnHubChi.textContent = `Giờ ${info.gio.ten}`;
  if (qct.loai === 'mau-tu') {
    els.tnHubPoint.textContent = qct.mauTu.mau;
    els.tnHubMeridian.textContent = `Mẫu Tử · ${qct.kinh}`;
  } else {
    els.tnHubPoint.textContent = qct.huyet;
    els.tnHubMeridian.textContent =
      qct.loai === 'phu-the'
        ? `Phu Thê · ${qct.kinh}`
        : `${qct.gocNgay} · ${qct.kinh}`;
  }

  els.tnWheelWrap.setAttribute('aria-valuenow', String(state.tyNgo.hourChi + 1));
  els.tnWheelWrap.setAttribute(
    'aria-valuetext',
    `Giờ ${info.gio.ten}, ${qct.nhan}: ${qct.huyet}, Linh Quy ${lq.huyet}`
  );

  updateTyNgoVisual();

  let qctBoxHtml = '';
  let qctNoteHtml = '';
  if (qct.loai === 'chinh-khai') {
    qctBoxHtml = `
      <div class="phap-box" style="margin-bottom:14px">
        <span class="phap-label">1. Tý Ngọ Lưu Chú · Chính khai Nạp Giáp (${esc(qct.gocNgay)}${qct.tuHomTruoc ? ' nối sang' : ''})</span>
        <span class="phap-value">${esc(qct.huyet)} (${esc(qct.ma)}) — ${esc(qct.kinh)} · ${esc(qct.nguDu)}</span>
      </div>
      ${
        qct.nguyen
          ? `<p style="margin:0 0 12px;font-size:0.88rem;color:var(--ink-muted)"><strong>Huyệt Nguyên phản bản đi kèm:</strong> ${esc(qct.nguyen)}</p>`
          : ''
      }
    `;
    qctNoteHtml = `Khớp <strong>bản cầm tay Nạp Giáp</strong>: gốc <strong>${esc(qct.gocNgay)}</strong>, giờ <strong>${esc(info.gio.ten)}</strong> (bước ${qct.buoc}/6 — vòng 60 huyệt chính khai).`;
  } else if (qct.loai === 'phu-the') {
    qctBoxHtml = `
      <div class="phap-box phap-box--phu-the" style="margin-bottom:14px">
        <span class="phap-label">1. Quản Chính Trai · Phu Thê hỗ dụng (${esc(qct.hopCap)})</span>
        <span class="phap-value">${esc(qct.huyet)} (${esc(qct.ma)}) — ${esc(qct.kinh)} · ${esc(qct.nguDu)}</span>
      </div>
      ${
        qct.nguyen
          ? `<p style="margin:0 0 12px;font-size:0.88rem;color:var(--ink-muted)"><strong>Huyệt Nguyên phản bản đi kèm:</strong> ${esc(qct.nguyen)}</p>`
          : ''
      }
    `;
    qctNoteHtml = `Giờ này bế theo Nạp Giáp cổ, nhưng mở theo <strong>Phu Thê hợp nhật</strong> (cặp ${esc(qct.hopCap)}, mượn huyệt của ngày <strong>${esc(qct.muonNgay)}</strong> — vòng 36 huyệt bổ sung).`;
  } else {
    qctBoxHtml = `
      <div class="phap-box phap-box--mau-tu" style="margin-bottom:14px">
        <span class="phap-label">1. Quản Chính Trai · Mẫu Tử điền sung (${esc(qct.gocNgay)})</span>
        <span class="phap-value">Bổ Mẫu: ${esc(qct.mauTu.mau)} (${esc(qct.mauTu.mauMa)}) · Tả Tử: ${esc(qct.mauTu.tu)} (${esc(qct.mauTu.tuMa)})</span>
      </div>
      <p style="margin:0 0 12px;font-size:0.86rem;color:var(--ink-muted)"><strong>Nguyên tắc:</strong> Hư thì bổ Mẫu (<strong>${esc(qct.mauTu.mau)}</strong> · ${esc(qct.mauTu.mauHanh)}), thực thì tả Tử (<strong>${esc(qct.mauTu.tu)}</strong> · ${esc(qct.mauTu.tuHanh)}) của chính kinh ${esc(qct.kinh)} đang vượng.</p>
    `;
    qctNoteHtml = `Giờ này nằm trong <strong>24 giờ bế cuối cùng</strong> của Nạp Giáp &amp; Phu Thê — được Quản Chính Trai điền kín bằng <strong>Mẫu Tử huyệt Nạp Tý</strong>.`;
  }

  els.tnDetail.innerHTML = `
    <div class="detail-badges">
      <span class="badge badge--organ">Ngày ${esc(info.ngay.ten)} (${info.ngay.laDuong ? 'Dương' : 'Âm'})</span>
      <span class="badge badge--group">Giờ ${esc(info.gio.ten)} · ${esc(info.khungGio)}</span>
      <span class="qct-badge qct-badge--${qct.loai === 'chinh-khai' ? 'chinh' : qct.loai}">${esc(qct.nhan)}</span>
    </div>

    <h2 class="detail-title">${
      qct.loai === 'mau-tu'
        ? `${esc(qct.mauTu.mau)} / ${esc(qct.mauTu.tu)}`
        : `${esc(qct.huyet)} (${esc(qct.ma)})`
    }</h2>
    <p class="detail-coche">${qctNoteHtml}</p>

    ${qctBoxHtml}

    <section class="detail-section">
      <h3>2. Tý Ngọ Lưu Chú · Nạp Tý Pháp (theo Chi giờ)</h3>
      <ul class="chip-list" style="margin-bottom:10px">
        <li class="chip"><strong>Kinh vượng:</strong> ${esc(nt.kinh)}</li>
        <li class="chip">Hành ${esc(nt.nhom)}</li>
      </ul>
      <div class="chip-list" style="margin-bottom:8px">
        ${nt.huyetGoiY.map((h) => `<span class="herb-pill">${esc(h)}</span>`).join('')}
      </div>
      <p style="margin:0;font-size:0.88rem;color:var(--ink-muted)">${esc(nt.ghiChu)}</p>
    </section>

    <section class="detail-section">
      <h3>3. Linh Quy Bát Pháp (8 Bát Mạch Giao Hội Huyệt)</h3>
      <p style="margin:0 0 8px;color:var(--ink);font-size:0.94rem">
        <strong>${esc(lq.huyet)} (${esc(lq.ma)})</strong> — thông ${esc(lq.mach)}<br />
        <span style="color:var(--ink-muted);font-size:0.88rem">Phối huyệt Chủ–Khách: <strong>${esc(lq.phoi)}</strong> · Quẻ ${esc(lq.que)} (dư ${t.du})</span>
      </p>
      <p style="margin:0;color:var(--ink-muted);font-size:0.86rem">Vùng tác dụng: ${esc(lq.vung)}</p>
      <div class="calc-box">
        <strong>Cách tính Linh Quy (khác Nạp Giáp):</strong><br />
        Số ngày (${esc(info.ngay.ten)}) = <strong>${t.soCanNgay} + ${t.soChiNgay}</strong> ·
        Số giờ (${esc(info.gio.ten)}) = <strong>${t.soCanGio} + ${t.soChiGio}</strong><br />
        Tổng = <strong>${t.tong}</strong> → chia <strong>${t.soChia}</strong> (${info.ngay.laDuong ? 'ngày Dương chia 9' : 'ngày Âm chia 6'})
        → lấy dư <strong>${t.du}</strong>${t.kyKhon ? ' (Trung cung ký Khôn → 2)' : ''}
        → <strong>${esc(lq.huyet)}</strong>
      </div>
    </section>

    ${
      lq.kiengThai
        ? `<p class="caution-box"><strong>Lưu ý thai kỳ:</strong> Huyệt <strong>${esc(lq.huyet)}</strong> cần thận trọng / kiêng kích thích mạnh ở phụ nữ có thai.</p>`
        : ''
    }

    <p class="detail-note"><strong>An toàn:</strong> Thông tin dành cho người có chuyên môn châm cứu học tập, không tự châm cứu tại nhà.</p>
  `;

  // Render 12-hour table for selected date
  const isToday = sameDate(state.tyNgo.date, nowInfo.date);
  els.tnScheduleTbody.innerHTML = Array.from({ length: 12 }, (_, chi) => {
    const row = calcTyNgoLinhQuy(state.tyNgo.date, chi);
    const active = chi === state.tyNgo.hourChi;
    const dot = isToday && chi === nowInfo.chi ? '<span class="schedule-now-dot" title="Giờ hiện tại"></span>' : '';
    const q = row.quanChinhTrai;
    const huyetText =
      q.loai === 'mau-tu'
        ? `<strong>${esc(q.mauTu.mau)}</strong> (${esc(q.mauTu.mauMa)}) / ${esc(q.mauTu.tu)} (${esc(q.mauTu.tuMa)})`
        : `<strong>${esc(q.huyet)}</strong> (${esc(q.ma)})`;
    const badgeCls = q.loai === 'chinh-khai' ? 'chinh' : q.loai;
    const badgeText =
      q.loai === 'chinh-khai' ? 'Chính khai' : q.loai === 'phu-the' ? 'Phu Thê' : 'Mẫu Tử';
    return `
      <tr data-row-chi="${chi}" class="${active ? 'is-active' : ''}">
        <td><strong>${esc(DIA_CHI[chi])}</strong> (${esc(KHUNG_GIO_NGAN[chi])})${dot}</td>
        <td>${esc(row.gio.ten)}</td>
        <td>${huyetText}</td>
        <td><span class="qct-badge qct-badge--${badgeCls}">${badgeText}</span></td>
        <td>${esc(row.napTy.tang)}</td>
        <td>${esc(row.linhQuy.huyet)} (${esc(row.linhQuy.ma)}) + ${esc(row.linhQuy.phoi.replace(/ · .*?\)/, ')'))}</td>
      </tr>
    `;
  }).join('');

  els.tnScheduleTbody.querySelectorAll('tr').forEach((tr) => {
    tr.addEventListener('click', () => {
      setTyNgoHour(Number(tr.dataset.rowChi));
    });
  });
}

function initTyNgoControls() {
  els.tnPrevDay.addEventListener('click', () => shiftTyNgoDay(-1));
  els.tnNextDay.addEventListener('click', () => shiftTyNgoDay(1));
  els.tnPrevHour.addEventListener('click', () => {
    if (state.tyNgo.hourChi === 0) shiftTyNgoDay(-1);
    setTyNgoHour(state.tyNgo.hourChi - 1);
  });
  els.tnNextHour.addEventListener('click', () => {
    if (state.tyNgo.hourChi === 11) shiftTyNgoDay(1);
    setTyNgoHour(state.tyNgo.hourChi + 1);
  });
  els.tnDate.addEventListener('change', () => {
    if (!els.tnDate.value) return;
    const [y, m, d] = els.tnDate.value.split('-').map(Number);
    state.tyNgo.date = new Date(y, m - 1, d);
    renderTyNgoState();
  });
  els.tnNow.addEventListener('click', () => {
    const n = getEffectiveNow();
    state.tyNgo.date = n.date;
    setTyNgoHour(n.chi);
  });

  // Drag / Click / Keyboard on 12-hour wheel
  let tnDrag = null;
  function tnAngle(event) {
    const rect = els.tnWheelWrap.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;
  }

  els.tnWheelWrap.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    els.tnWheelWrap.setPointerCapture(e.pointerId);
    els.tnWheelWrap.classList.add('is-dragging');
    tnDrag = {
      pointerId: e.pointerId,
      prevAngle: tnAngle(e),
      moved: 0,
      targetSlice: e.target.closest('.wheel-slice')
    };
  });

  els.tnWheelWrap.addEventListener('pointermove', (e) => {
    if (!tnDrag || e.pointerId !== tnDrag.pointerId) return;
    const angle = tnAngle(e);
    let delta = angle - tnDrag.prevAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    tnDrag.prevAngle = angle;
    tnDrag.moved += Math.abs(delta);
    state.tyNgo.rotation += delta;
    updateTyNgoVisual();
  });

  function finishTnDrag(e) {
    if (!tnDrag || (e && e.pointerId !== tnDrag.pointerId)) return;
    const info = tnDrag;
    tnDrag = null;
    els.tnWheelWrap.classList.remove('is-dragging');
    if (info.moved < 4 && info.targetSlice) {
      setTyNgoHour(Number(info.targetSlice.dataset.chi));
      return;
    }
    const rawChi = Math.round(-state.tyNgo.rotation / 30);
    setTyNgoHour(rawChi);
  }

  els.tnWheelWrap.addEventListener('pointerup', finishTnDrag);
  els.tnWheelWrap.addEventListener('pointercancel', finishTnDrag);

  els.tnWheelWrap.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setTyNgoHour(state.tyNgo.hourChi + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setTyNgoHour(state.tyNgo.hourChi - 1);
    }
  });
}

// Bootstrap
initWheelSelector();
initReverseControls();
initTyNgoControls();
selectWheel(BAN_XOAY[0].id, 0);
renderReverse();
