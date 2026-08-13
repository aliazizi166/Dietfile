const SEED_FOOD_DB = [{"id": "f1", "name": "تخم مرغ بزرگ", "category": "پروتئین", "basis": "1 عدد (~60 گرم)", "unitType": "count", "unitLabel": "عدد", "calories": 75, "protein": 6.3, "carbs": 0.4, "fat": 4.8, "note": "میانگین یک عدد بزرگ"}, {"id": "f2", "name": "نان تست", "category": "غلات", "basis": "1 عدد (~40 گرم)", "unitType": "count", "unitLabel": "عدد", "calories": 106.4, "protein": 3.56, "carbs": 19.76, "fat": 1.32, "note": "بسته به برند متغیر"}, {"id": "f3", "name": "کره", "category": "چربی", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 717, "protein": 0.9, "carbs": 0.1, "fat": 81.1, "note": ""}, {"id": "f4", "name": "روغن", "category": "چربی", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 884, "protein": 0, "carbs": 0, "fat": 100, "note": ""}, {"id": "f5", "name": "شیر کم‌چرب 0.4%", "category": "لبنیات", "basis": "100 گرم/میلی‌لیتر", "unitType": "weight", "unitLabel": "میلی‌لیتر", "calories": 36, "protein": 3.4, "carbs": 4.8, "fat": 0.8, "note": "کالری طبق عدد کاربر"}, {"id": "f6", "name": "پروتئین Whey با 200 گرم شیر", "category": "مکمل", "basis": "1 اسکوپ", "unitType": "count", "unitLabel": "اسکوپ", "calories": 190, "protein": 31, "carbs": 3, "fat": 2, "note": "پروتئین تقریبی؛ برچسب محصول دقیق‌تر"}, {"id": "f7", "name": "سیب", "category": "میوه", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 95, "protein": 0.5, "carbs": 25, "fat": 0.2, "note": ""}, {"id": "f8", "name": "گلابی", "category": "میوه", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 100, "protein": 0.5, "carbs": 25, "fat": 0.2, "note": ""}, {"id": "f9", "name": "آلو", "category": "میوه", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 30, "protein": 0.5, "carbs": 7.5, "fat": 0.3, "note": ""}, {"id": "f10", "name": "زردآلو", "category": "میوه", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 17, "protein": 0.5, "carbs": 4, "fat": 0.4, "note": ""}, {"id": "f11", "name": "انگور", "category": "میوه", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 69, "protein": 0.7, "carbs": 18.1, "fat": 0.2, "note": ""}, {"id": "f12", "name": "کشمش", "category": "میوه خشک", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 299, "protein": 3.1, "carbs": 79.2, "fat": 0.5, "note": ""}, {"id": "f13", "name": "هندوانه", "category": "میوه", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 30, "protein": 0.6, "carbs": 7.6, "fat": 0.2, "note": ""}, {"id": "f14", "name": "موز", "category": "میوه", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 105, "protein": 1.3, "carbs": 27, "fat": 0.3, "note": ""}, {"id": "f15", "name": "پرتقال", "category": "میوه", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 47, "protein": 0.9, "carbs": 11.8, "fat": 0.1, "note": ""}, {"id": "f16", "name": "کیوی", "category": "میوه", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 61, "protein": 1.1, "carbs": 14.7, "fat": 0.5, "note": ""}, {"id": "f17", "name": "بادمجان", "category": "سبزیجات", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 25, "protein": 1, "carbs": 5.9, "fat": 0.2, "note": ""}, {"id": "f18", "name": "هویج", "category": "سبزیجات", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 41, "protein": 0.9, "carbs": 9.6, "fat": 0.2, "note": ""}, {"id": "f19", "name": "پیاز", "category": "سبزیجات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 40, "protein": 1.1, "carbs": 9.3, "fat": 0.1, "note": ""}, {"id": "f20", "name": "سیب زمینی", "category": "کربوهیدرات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 77, "protein": 2, "carbs": 17.5, "fat": 0.1, "note": "خام"}, {"id": "f21", "name": "برنج سفید خشک", "category": "غلات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 365, "protein": 7.1, "carbs": 80, "fat": 0.7, "note": "وزن خشک"}, {"id": "f22", "name": "ماکارونی خشک", "category": "غلات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 371, "protein": 13, "carbs": 74.7, "fat": 1.5, "note": "وزن خشک"}, {"id": "f23", "name": "عدس خشک", "category": "حبوبات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 352, "protein": 24.6, "carbs": 63.4, "fat": 1.1, "note": "وزن خشک"}, {"id": "f24", "name": "لوبیا چیتی خشک", "category": "حبوبات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 347, "protein": 21.4, "carbs": 62.6, "fat": 1.2, "note": "وزن خشک"}, {"id": "f25", "name": "نخود خشک", "category": "حبوبات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 364, "protein": 19.3, "carbs": 60.7, "fat": 6, "note": "وزن خشک"}, {"id": "f26", "name": "تن ماهی", "category": "پروتئین", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 198, "protein": 29.1, "carbs": 0, "fat": 8.2, "note": ""}, {"id": "f27", "name": "ماهی سالمون", "category": "پروتئین", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 208, "protein": 20.4, "carbs": 0, "fat": 13.4, "note": ""}, {"id": "f28", "name": "سینه مرغ", "category": "پروتئین", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 165, "protein": 31, "carbs": 0, "fat": 3.6, "note": "پخته بدون پوست"}, {"id": "f29", "name": "ران مرغ بدون پوست", "category": "پروتئین", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 209, "protein": 26, "carbs": 0, "fat": 10.9, "note": "پخته"}, {"id": "f30", "name": "گوشت چرخ‌کرده 8–12٪ چربی", "category": "پروتئین", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 172, "protein": 20, "carbs": 0, "fat": 10, "note": "تقریبی"}, {"id": "f31", "name": "برگر گوشت 10٪ چربی", "category": "پروتئین", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 220, "protein": 25, "carbs": 2, "fat": 12, "note": "تقریبی"}, {"id": "f32", "name": "ماست یونانی 2٪", "category": "لبنیات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 58, "protein": 6, "carbs": 4, "fat": 3.4, "note": ""}, {"id": "f33", "name": "پنیرDanablu", "category": "لبنیات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 354, "protein": 21, "carbs": 0.5, "fat": 49, "note": ""}, {"id": "f34", "name": "پنیر Puck", "category": "لبنیات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 226, "protein": 12, "carbs": 6.3, "fat": 28, "note": "تقریبی"}, {"id": "f35", "name": "مغزهای مخلوط", "category": "مغزیجات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 607, "protein": 20, "carbs": 21, "fat": 54, "note": ""}, {"id": "f36", "name": "مایونز", "category": "سس", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 680, "protein": 1, "carbs": 1, "fat": 75, "note": ""}, {"id": "f37", "name": "کچاپ", "category": "سس", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 112, "protein": 1.3, "carbs": 26, "fat": 0.2, "note": ""}, {"id": "f38", "name": "سس برگر", "category": "سس", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 450, "protein": 1, "carbs": 12, "fat": 44, "note": "تقریبی"}, {"id": "f39", "name": "قهوه سیاه", "category": "نوشیدنی", "basis": "100 میلی‌لیتر", "unitType": "weight", "unitLabel": "میلی‌لیتر", "calories": 2, "protein": 0.1, "carbs": 0, "fat": 0, "note": "بدون شکر/شیر"}, {"id": "f40", "name": "جو دوسر خشک", "category": "غلات", "basis": "100 گرم", "unitType": "weight", "unitLabel": "گرم", "calories": 389, "protein": 16.9, "carbs": 66.3, "fat": 6.9, "note": ""}, {"id": "f41", "name": "نان لواش", "category": "غلات", "basis": "1 عدد (~80 گرم)", "unitType": "count", "unitLabel": "عدد", "calories": 232, "protein": 8, "carbs": 47.2, "fat": 0.8, "note": ""}, {"id": "f42", "name": "همبرگر", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 700, "protein": 40, "carbs": 45, "fat": 39, "note": "150 گرم گوشت، یک نان"}, {"id": "f43", "name": "خوراک لوبیا  100 گرم خشک با سیب زمینی", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 462, "protein": 23, "carbs": 79, "fat": 6.3, "note": ""}, {"id": "f44", "name": "خوراک عدس 100 گرم خشک بدون گوشت", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 462, "protein": 23, "carbs": 79, "fat": 6.3, "note": ""}, {"id": "f45", "name": "خوراک عدس 100 گرم خشک با 150 گوشت", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 650, "protein": 55, "carbs": 61, "fat": 21, "note": ""}, {"id": "f46", "name": "ماهی پلو 250 گرم", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 835, "protein": 55, "carbs": 60, "fat": 39, "note": ""}, {"id": "f47", "name": "صبحانه تخم مرغ", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 250, "protein": 17, "carbs": 20, "fat": 11, "note": ""}, {"id": "f48", "name": "صبحانه با پنیر", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 135, "protein": 6, "carbs": 20, "fat": 4, "note": ""}, {"id": "f49", "name": "صبحانه املت", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 320, "protein": 18, "carbs": 25, "fat": 16, "note": ""}, {"id": "f50", "name": "آبگوشت", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 830, "protein": 45, "carbs": 100, "fat": 30, "note": ""}, {"id": "f51", "name": "آش یک کاسه", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 800, "protein": 32, "carbs": 114, "fat": 25, "note": ""}, {"id": "f52", "name": "کوبیده 300 گرم با برنج", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 1000, "protein": 60, "carbs": 65, "fat": 60, "note": ""}, {"id": "f53", "name": "جوجه کباب 250 گرم با برنج", "category": "غذا", "basis": "1 عدد", "unitType": "count", "unitLabel": "عدد", "calories": 750, "protein": 80, "carbs": 62, "fat": 16, "note": ""}];
const SEED_DAILY_LOG = [{"id": "log1", "date": "2026-08-13", "meal": "صبحانه", "foodId": "f47", "foodName": "صبحانه تخم مرغ", "qty": 1, "ratio": 1, "calories": 250, "protein": 17, "carbs": 20, "fat": 11, "note": ""}, {"id": "log2", "date": "2026-08-13", "meal": "قبل تمرین", "foodId": "f6", "foodName": "پروتئین Whey با 200 گرم شیر", "qty": 1, "ratio": 1, "calories": 190, "protein": 31, "carbs": 3, "fat": 2, "note": ""}, {"id": "log3", "date": "2026-08-13", "meal": "میان‌وعده", "foodId": "f7", "foodName": "سیب", "qty": 1, "ratio": 1, "calories": 95, "protein": 0.5, "carbs": 25, "fat": 0.2, "note": ""}, {"id": "log4", "date": "2026-08-13", "meal": "ناهار", "foodId": "f43", "foodName": "خوراک لوبیا  100 گرم خشک با سیب زمینی", "qty": 1, "ratio": 1, "calories": 462, "protein": 23, "carbs": 79, "fat": 6.3, "note": ""}, {"id": "log5", "date": "2026-08-13", "meal": "ناهار", "foodId": "f32", "foodName": "ماست یونانی 2٪", "qty": 250, "ratio": 2.5, "calories": 145, "protein": 15, "carbs": 10, "fat": 8.5, "note": ""}];
/* ============================================================
   ترازو — ردیاب روزانه کالری و پروتئین
   Vanilla JS single-file app. All data persisted to localStorage.
   ============================================================ */

const STORAGE_KEY = 'tarazu_nutrition_state_v1';
const WEEKDAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
const MEALS = ['صبحانه', 'میان‌وعده صبح', 'ناهار', 'میان‌وعده عصر', 'قبل تمرین', 'بعد تمرین', 'شام', 'میان‌وعده شب'];

/* ---------------- utilities ---------------- */
function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function todayISO() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off * 60000);
  return local.toISOString().slice(0, 10);
}
function fmtNum(n, digits) {
  if (n === null || n === undefined || isNaN(n)) return '0';
  const v = Math.round(n * Math.pow(10, digits || 0)) / Math.pow(10, digits || 0);
  return v.toLocaleString('en-US');
}
function fmtDateDisplay(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  try {
    return d.toLocaleDateString('fa-IR-u-ca-gregory', { year: 'numeric', month: '2-digit', day: '2-digit' });
  } catch (e) {
    return iso;
  }
}
function weekdayOf(iso) {
  const d = new Date(iso + 'T00:00:00');
  // JS getDay(): 0=Sunday ... 6=Saturday. We want شنبه(Sat)=0 ... جمعه(Fri)=6
  const jsDay = d.getDay(); // 0=Sun
  const map = { 6: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 };
  return WEEKDAYS[map[jsDay]];
}
function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._tm);
  toast._tm = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------------- state ---------------- */
function defaultState() {
  return {
    foodDB: JSON.parse(JSON.stringify(SEED_FOOD_DB)),
    dailyLog: JSON.parse(JSON.stringify(SEED_DAILY_LOG)),
    plans: [],
    weightLog: [],
    goals: { calories: 2200, protein: 160, carbs: 220, fat: 70, weight: 85 }
  };
}
let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const def = defaultState();
    return {
      foodDB: parsed.foodDB && parsed.foodDB.length ? parsed.foodDB : def.foodDB,
      dailyLog: parsed.dailyLog || [],
      plans: parsed.plans || [],
      weightLog: parsed.weightLog || [],
      goals: Object.assign({}, def.goals, parsed.goals || {})
    };
  } catch (e) {
    console.error('state load failed', e);
    return defaultState();
  }
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ---------------- nutrition math ---------------- */
function findFoodById(id) { return state.foodDB.find(f => f.id === id); }
function findFoodByName(name) {
  if (!name) return null;
  const n = name.trim();
  return state.foodDB.find(f => f.name.trim() === n) || null;
}
function computeForFood(food, qty) {
  qty = Number(qty) || 0;
  const ratio = food.unitType === 'weight' ? qty / 100 : qty;
  return {
    ratio,
    calories: food.calories * ratio,
    protein: food.protein * ratio,
    carbs: food.carbs * ratio,
    fat: food.fat * ratio
  };
}
function qtyLabelFor(food) {
  if (!food) return 'مقدار';
  return food.unitType === 'weight' ? `مقدار (${food.unitLabel})` : `تعداد (${food.unitLabel})`;
}

function sumEntries(entries) {
  return entries.reduce((acc, e) => {
    acc.calories += Number(e.calories) || 0;
    acc.protein += Number(e.protein) || 0;
    acc.carbs += Number(e.carbs) || 0;
    acc.fat += Number(e.fat) || 0;
    return acc;
  }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
}
function entriesForDate(date) { return state.dailyLog.filter(e => e.date === date); }

/* ============================================================
   NAVIGATION
   ============================================================ */
function initNav() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const page = btn.dataset.page;
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById('page-' + page).classList.add('active');
      if (page === 'dashboard') renderDashboard();
      if (page === 'log') renderLogPage();
      if (page === 'fooddb') renderFoodTable();
      if (page === 'plan') renderPlanPage();
      if (page === 'analysis') renderAnalysis();
      if (page === 'settings') renderSettings();
    });
  });
}

/* ============================================================
   MODALS
   ============================================================ */
function initModals() {
  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.openModal).classList.add('open');
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.closeModal).classList.remove('open');
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(ov => {
    ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.remove('open'); });
  });
}

/* ============================================================
   FOOD DATALIST (shared across log + plan forms)
   ============================================================ */
function refreshFoodDatalist() {
  const dl = document.getElementById('foodOptions');
  dl.innerHTML = state.foodDB
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name, 'fa'))
    .map(f => `<option value="${escapeHtml(f.name)}">${escapeHtml(f.category)} · ${escapeHtml(f.basis)}</option>`)
    .join('');
}

/* ============================================================
   FOOD DATABASE PAGE
   ============================================================ */
function renderFoodTable() {
  const filterVal = (document.getElementById('foodSearchBox').value || '').trim().toLowerCase();
  const tbody = document.querySelector('#foodTable tbody');
  let list = state.foodDB.slice().sort((a, b) => a.category.localeCompare(b.category, 'fa') || a.name.localeCompare(b.name, 'fa'));
  if (filterVal) {
    list = list.filter(f => f.name.toLowerCase().includes(filterVal) || f.category.toLowerCase().includes(filterVal));
  }
  document.getElementById('foodCountBadge').textContent = list.length + ' مورد';
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="8"><div class="empty-state">موردی یافت نشد</div></td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(f => `
    <tr>
      <td>${escapeHtml(f.name)}${f.note ? `<div style="font-size:11px;color:var(--text-dim);margin-top:2px;">${escapeHtml(f.note)}</div>` : ''}</td>
      <td><span class="tag">${escapeHtml(f.category || '-')}</span></td>
      <td style="color:var(--text-dim);font-size:12px;">${escapeHtml(f.basis || (f.unitType === 'weight' ? '100 ' + f.unitLabel : '1 ' + f.unitLabel))}</td>
      <td class="num">${fmtNum(f.calories, 1)}</td>
      <td class="num">${fmtNum(f.protein, 1)}</td>
      <td class="num">${fmtNum(f.carbs, 1)}</td>
      <td class="num">${fmtNum(f.fat, 1)}</td>
      <td style="white-space:nowrap;">
        <button class="icon-btn edit" data-edit-food="${f.id}" title="ویرایش">✎</button>
        <button class="icon-btn" data-del-food="${f.id}" title="حذف">✕</button>
      </td>
    </tr>`).join('');

  tbody.querySelectorAll('[data-edit-food]').forEach(b => b.addEventListener('click', () => openEditFood(b.dataset.editFood)));
  tbody.querySelectorAll('[data-del-food]').forEach(b => b.addEventListener('click', () => deleteFood(b.dataset.delFood)));
}

function openEditFood(id) {
  const f = findFoodById(id);
  if (!f) return;
  document.getElementById('efId').value = f.id;
  document.getElementById('efName').value = f.name;
  document.getElementById('efCategory').value = f.category;
  document.getElementById('efUnitType').value = f.unitType;
  document.getElementById('efCal').value = f.calories;
  document.getElementById('efProt').value = f.protein;
  document.getElementById('efCarb').value = f.carbs;
  document.getElementById('efFat').value = f.fat;
  document.getElementById('editFoodModal').classList.add('open');
}

function deleteFood(id) {
  const f = findFoodById(id);
  if (!f) return;
  const usedCount = state.dailyLog.filter(e => e.foodId === id).length;
  const msg = usedCount
    ? `این ماده در ${usedCount} ثبت روزانه استفاده شده. حذف آن، ثبت‌های قبلی را دست‌نخورده نگه می‌دارد اما دیگر در پایگاه داده نخواهد بود. ادامه می‌دهید؟`
    : `ماده «${f.name}» حذف شود؟`;
  if (!confirm(msg)) return;
  state.foodDB = state.foodDB.filter(x => x.id !== id);
  saveState();
  renderFoodTable();
  refreshFoodDatalist();
  toast('ماده غذایی حذف شد');
}

function initFoodDbPage() {
  document.getElementById('foodSearchBox').addEventListener('input', renderFoodTable);

  document.getElementById('newFoodForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const food = {
      id: uid('f'),
      name: document.getElementById('nfName').value.trim(),
      category: document.getElementById('nfCategory').value.trim() || 'متفرقه',
      unitType: document.getElementById('nfUnitType').value,
      unitLabel: document.getElementById('nfUnitType').value === 'weight' ? 'گرم' : 'عدد',
      basis: document.getElementById('nfUnitType').value === 'weight' ? '100 گرم' : '1 عدد',
      calories: parseFloat(document.getElementById('nfCal').value) || 0,
      protein: parseFloat(document.getElementById('nfProt').value) || 0,
      carbs: parseFloat(document.getElementById('nfCarb').value) || 0,
      fat: parseFloat(document.getElementById('nfFat').value) || 0,
      note: document.getElementById('nfNote').value.trim()
    };
    if (!food.name) return;
    state.foodDB.push(food);
    saveState();
    e.target.reset();
    document.getElementById('newFoodModal').classList.remove('open');
    renderFoodTable();
    refreshFoodDatalist();
    toast('ماده غذایی جدید اضافه شد');
  });

  document.getElementById('editFoodForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = findFoodById(document.getElementById('efId').value);
    if (!f) return;
    f.name = document.getElementById('efName').value.trim();
    f.category = document.getElementById('efCategory').value.trim();
    f.unitType = document.getElementById('efUnitType').value;
    f.unitLabel = f.unitType === 'weight' ? (f.unitLabel && f.unitLabel !== 'عدد' && f.unitLabel !== 'اسکوپ' ? f.unitLabel : 'گرم') : (f.unitLabel === 'گرم' || f.unitLabel === 'میلی‌لیتر' ? 'عدد' : f.unitLabel);
    f.calories = parseFloat(document.getElementById('efCal').value) || 0;
    f.protein = parseFloat(document.getElementById('efProt').value) || 0;
    f.carbs = parseFloat(document.getElementById('efCarb').value) || 0;
    f.fat = parseFloat(document.getElementById('efFat').value) || 0;
    saveState();
    document.getElementById('editFoodModal').classList.remove('open');
    renderFoodTable();
    refreshFoodDatalist();
    toast('تغییرات ذخیره شد');
  });
}

/* ============================================================
   DAILY LOG PAGE
   ============================================================ */
function renderLogPreview() {
  const name = document.getElementById('logFoodSearch').value;
  const food = findFoodByName(name);
  const qtyInput = document.getElementById('logQty');
  document.getElementById('logQtyLabel').textContent = qtyLabelFor(food);
  const preview = document.getElementById('logPreview');
  if (!food) { preview.textContent = ''; return; }
  const r = computeForFood(food, qtyInput.value);
  preview.innerHTML = `≈ <b style="color:var(--gold);">${fmtNum(r.calories, 0)} kcal</b> · پروتئین ${fmtNum(r.protein, 1)}g · کربوهیدرات ${fmtNum(r.carbs, 1)}g · چربی ${fmtNum(r.fat, 1)}g`;
}

function renderLogTable(date) {
  const tbody = document.getElementById('logTable');
  const entries = entriesForDate(date).sort((a, b) => MEALS.indexOf(a.meal) - MEALS.indexOf(b.meal));
  if (!entries.length) {
    tbody.innerHTML = `<div class="empty-state">هنوز آیتمی برای این تاریخ ثبت نشده است.</div>`;
    return;
  }
  const totals = sumEntries(entries);
  tbody.innerHTML = `<table>
    <thead><tr><th>وعده</th><th>ماده غذایی</th><th>مقدار</th><th>کالری</th><th>پروتئین</th><th>کربوهیدرات</th><th>چربی</th><th></th></tr></thead>
    <tbody>
      ${entries.map(e => `
        <tr>
          <td><span class="tag">${escapeHtml(e.meal || '-')}</span></td>
          <td>${escapeHtml(e.foodName)}${e.note ? `<div style="font-size:11px;color:var(--text-dim);">${escapeHtml(e.note)}</div>` : ''}</td>
          <td class="num">${fmtNum(e.qty, 2)}</td>
          <td class="num">${fmtNum(e.calories, 0)}</td>
          <td class="num">${fmtNum(e.protein, 1)}</td>
          <td class="num">${fmtNum(e.carbs, 1)}</td>
          <td class="num">${fmtNum(e.fat, 1)}</td>
          <td><button class="icon-btn" data-del-log="${e.id}" title="حذف">✕</button></td>
        </tr>`).join('')}
    </tbody>
    <tfoot><tr style="font-weight:700;">
      <td colspan="3">مجموع روز</td>
      <td class="num">${fmtNum(totals.calories, 0)}</td>
      <td class="num">${fmtNum(totals.protein, 1)}</td>
      <td class="num">${fmtNum(totals.carbs, 1)}</td>
      <td class="num">${fmtNum(totals.fat, 1)}</td>
      <td></td>
    </tr></tfoot>
  </table>`;
  tbody.querySelectorAll('[data-del-log]').forEach(b => b.addEventListener('click', () => {
    if (!confirm('این آیتم حذف شود؟')) return;
    state.dailyLog = state.dailyLog.filter(x => x.id !== b.dataset.delLog);
    saveState();
    renderLogTable(document.getElementById('logListDate').value);
    if (document.getElementById('page-dashboard').classList.contains('active')) renderDashboard();
  }));
}

function renderLogPage() {
  const listDate = document.getElementById('logListDate');
  if (!listDate.value) listDate.value = todayISO();
  renderLogTable(listDate.value);
  renderLogPreview();
}

function initLogPage() {
  document.getElementById('logDate').value = todayISO();
  document.getElementById('logListDate').value = todayISO();

  document.getElementById('logFoodSearch').addEventListener('input', renderLogPreview);
  document.getElementById('logQty').addEventListener('input', renderLogPreview);
  document.getElementById('logListDate').addEventListener('change', (e) => renderLogTable(e.target.value));

  document.getElementById('logForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const food = findFoodByName(document.getElementById('logFoodSearch').value);
    if (!food) { toast('ماده غذایی در پایگاه داده یافت نشد — از «+ ماده جدید» استفاده کنید'); return; }
    const qty = parseFloat(document.getElementById('logQty').value) || 0;
    const r = computeForFood(food, qty);
    const entry = {
      id: uid('log'),
      date: document.getElementById('logDate').value || todayISO(),
      meal: document.getElementById('logMeal').value,
      foodId: food.id,
      foodName: food.name,
      qty, ratio: r.ratio,
      calories: r.calories, protein: r.protein, carbs: r.carbs, fat: r.fat,
      note: document.getElementById('logNote').value.trim()
    };
    state.dailyLog.push(entry);
    saveState();
    e.target.reset();
    document.getElementById('logDate').value = entry.date;
    document.getElementById('logQty').value = 1;
    document.getElementById('logPreview').textContent = '';
    document.getElementById('logListDate').value = entry.date;
    renderLogTable(entry.date);
    toast('آیتم به ثبت روزانه اضافه شد');
    if (document.getElementById('page-dashboard').classList.contains('active')) renderDashboard();
  });
}

/* ============================================================
   DASHBOARD PAGE
   ============================================================ */
function renderGauge(consumed, goal) {
  const svg = document.getElementById('calGauge');
  const size = 150, cx = size / 2, cy = size / 2, r = 60;
  const circumference = 2 * Math.PI * r;
  const pct = goal > 0 ? Math.min(consumed / goal, 1.35) : 0;
  const over = consumed > goal && goal > 0;
  const dash = Math.min(pct, 1) * circumference;
  const color = over ? 'var(--rust)' : (pct > 0.85 ? 'var(--sage)' : 'var(--gold)');
  // tick marks
  let ticks = '';
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * 2 * Math.PI - Math.PI / 2;
    const inner = r + 8, outer = r + (i % 6 === 0 ? 13 : 11);
    const x1 = cx + inner * Math.cos(a), y1 = cy + inner * Math.sin(a);
    const x2 = cx + outer * Math.cos(a), y2 = cy + outer * Math.sin(a);
    ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#3a3222" stroke-width="${i % 6 === 0 ? 2 : 1}"/>`;
  }
  svg.innerHTML = `
    ${ticks}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2c2718" stroke-width="12"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="12"
      stroke-linecap="round" stroke-dasharray="${dash} ${circumference}"
      transform="rotate(-90 ${cx} ${cy})" style="transition:stroke-dasharray .4s ease;"/>
  `;
  const centerEl = document.getElementById('gaugeCenterText');
  centerEl.innerHTML = `<b>${fmtNum(consumed, 0)}</b><span>از ${fmtNum(goal, 0)} kcal</span>`;
}

function renderDashboard() {
  const dateInput = document.getElementById('dashDate');
  if (!dateInput.value) dateInput.value = todayISO();
  const date = dateInput.value;
  document.getElementById('todayPill').textContent = fmtDateDisplay(todayISO());

  const entries = entriesForDate(date);
  const totals = sumEntries(entries);
  const g = state.goals;

  renderGauge(totals.calories, g.calories);

  document.getElementById('statCal').innerHTML = `${fmtNum(totals.calories, 0)} <small>kcal</small>`;
  document.getElementById('statProt').innerHTML = `${fmtNum(totals.protein, 1)} <small>g</small>`;
  document.getElementById('statCarb').innerHTML = `${fmtNum(totals.carbs, 1)} <small>g</small>`;
  document.getElementById('statFat').innerHTML = `${fmtNum(totals.fat, 1)} <small>g</small>`;

  const kcalFromMacros = totals.protein * 4 + totals.carbs * 4 + totals.fat * 9;
  const legend = document.getElementById('dashMacroLegend');
  const macroDefs = [
    { label: 'پروتئین', val: totals.protein * 4, color: 'var(--sage)' },
    { label: 'کربوهیدرات', val: totals.carbs * 4, color: 'var(--gold)' },
    { label: 'چربی', val: totals.fat * 9, color: 'var(--rust)' }
  ];
  legend.innerHTML = macroDefs.map(m => {
    const pct = kcalFromMacros > 0 ? Math.round((m.val / kcalFromMacros) * 100) : 0;
    return `<div class="row"><span class="dot" style="background:${m.color};"></span>${m.label} — ${pct}%</div>`;
  }).join('');

  const bars = document.getElementById('dashGoalBars');
  function barRow(label, val, goal, cls) {
    const pct = goal > 0 ? Math.min((val / goal) * 100, 100) : 0;
    const overFlag = goal > 0 && val > goal;
    return `<div style="margin-bottom:14px;">
      <div class="flex-between" style="margin-bottom:4px;">
        <span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">${label}</span>
        <span class="num" style="font-size:12.5px;${overFlag ? 'color:var(--rust);' : ''}">${fmtNum(val, 1)} / ${fmtNum(goal, 0)}</span>
      </div>
      <div class="bar-track"><div class="bar-fill ${overFlag ? 'rust' : cls}" style="width:${pct}%;"></div></div>
    </div>`;
  }
  bars.innerHTML =
    barRow('کالری (kcal)', totals.calories, g.calories, '') +
    barRow('پروتئین (g)', totals.protein, g.protein, 'sage') +
    barRow('کربوهیدرات (g)', totals.carbs, g.carbs, '') +
    barRow('چربی (g)', totals.fat, g.fat, 'rust');

  // today's items table reused
  const wrap = document.getElementById('dashTodayTable');
  if (!entries.length) {
    wrap.innerHTML = `<div class="empty-state">
      <div>هنوز چیزی برای این روز ثبت نشده. از «ثبت روزانه» یا دکمه بالا استفاده کنید.</div>
    </div>`;
  } else {
    const sorted = entries.slice().sort((a, b) => MEALS.indexOf(a.meal) - MEALS.indexOf(b.meal));
    wrap.innerHTML = `<table>
      <thead><tr><th>وعده</th><th>ماده غذایی</th><th>مقدار</th><th>کالری</th><th>پروتئین</th></tr></thead>
      <tbody>
        ${sorted.map(e => `<tr>
          <td><span class="tag">${escapeHtml(e.meal || '-')}</span></td>
          <td>${escapeHtml(e.foodName)}</td>
          <td class="num">${fmtNum(e.qty, 2)}</td>
          <td class="num">${fmtNum(e.calories, 0)}</td>
          <td class="num">${fmtNum(e.protein, 1)}</td>
        </tr>`).join('')}
      </tbody>
    </table>`;
  }
}

function initDashboard() {
  document.getElementById('dashDate').addEventListener('change', renderDashboard);
}

/* ============================================================
   WEEKLY PLAN PAGE
   ============================================================ */
let currentPlanId = null;
let currentPlanDay = WEEKDAYS[0];

function ensurePlanDefaults() {
  if (!state.plans.length) {
    const p = { id: uid('plan'), name: 'برنامه هفتگی من', days: {} };
    WEEKDAYS.forEach(d => p.days[d] = []);
    state.plans.push(p);
    saveState();
  }
  if (!currentPlanId || !state.plans.find(p => p.id === currentPlanId)) {
    currentPlanId = state.plans[0].id;
  }
}
function currentPlan() { return state.plans.find(p => p.id === currentPlanId); }

function renderPlanSelect() {
  const sel = document.getElementById('planSelect');
  sel.innerHTML = state.plans.map(p => `<option value="${p.id}" ${p.id === currentPlanId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');
}

function renderPlanDayTabs() {
  const wrap = document.getElementById('planDayTabs');
  wrap.innerHTML = WEEKDAYS.map(d => `<button type="button" class="pill-tab ${d === currentPlanDay ? 'active' : ''}" data-day="${d}">${d}</button>`).join('');
  wrap.querySelectorAll('.pill-tab').forEach(b => b.addEventListener('click', () => {
    currentPlanDay = b.dataset.day;
    renderPlanDayTabs();
    renderPlanDayTable();
  }));
}

function dayPlanTotals(plan, day) {
  const items = plan.days[day] || [];
  const withNums = items.map(it => {
    const food = findFoodById(it.foodId) || { name: it.foodName, calories: 0, protein: 0, carbs: 0, fat: 0, unitType: 'count' };
    const r = computeForFood(food, it.qty);
    return Object.assign({}, it, r, { foodName: food.name });
  });
  return { items: withNums, totals: sumEntries(withNums) };
}

function renderPlanDayTable() {
  const plan = currentPlan();
  if (!plan) return;
  const { items, totals } = dayPlanTotals(plan, currentPlanDay);
  const wrap = document.getElementById('planDayTable');
  if (!items.length) {
    wrap.innerHTML = `<div class="empty-state">برای ${currentPlanDay} هنوز آیتمی اضافه نشده.</div>`;
    return;
  }
  wrap.innerHTML = `<table>
    <thead><tr><th>وعده</th><th>ماده غذایی</th><th>مقدار</th><th>کالری</th><th>پروتئین</th><th>کربوهیدرات</th><th>چربی</th><th></th></tr></thead>
    <tbody>
      ${items.map(it => `<tr>
        <td><span class="tag">${escapeHtml(it.meal)}</span></td>
        <td>${escapeHtml(it.foodName)}</td>
        <td class="num">${fmtNum(it.qty, 2)}</td>
        <td class="num">${fmtNum(it.calories, 0)}</td>
        <td class="num">${fmtNum(it.protein, 1)}</td>
        <td class="num">${fmtNum(it.carbs, 1)}</td>
        <td class="num">${fmtNum(it.fat, 1)}</td>
        <td><button class="icon-btn" data-del-plan-item="${it.id}" title="حذف">✕</button></td>
      </tr>`).join('')}
    </tbody>
    <tfoot><tr style="font-weight:700;">
      <td colspan="3">مجموع ${currentPlanDay}</td>
      <td class="num">${fmtNum(totals.calories, 0)}</td>
      <td class="num">${fmtNum(totals.protein, 1)}</td>
      <td class="num">${fmtNum(totals.carbs, 1)}</td>
      <td class="num">${fmtNum(totals.fat, 1)}</td>
      <td></td>
    </tr></tfoot>
  </table>`;
  wrap.querySelectorAll('[data-del-plan-item]').forEach(b => b.addEventListener('click', () => {
    const plan = currentPlan();
    plan.days[currentPlanDay] = plan.days[currentPlanDay].filter(x => x.id !== b.dataset.delPlanItem);
    saveState();
    renderPlanDayTable();
    renderPlanWeekChartAndSummary();
  }));
}

let planWeekChartInst = null;
function renderPlanWeekChartAndSummary() {
  const plan = currentPlan();
  if (!plan) return;
  const perDay = WEEKDAYS.map(d => dayPlanTotals(plan, d).totals);
  const g = state.goals;

  const ctx = document.getElementById('planWeekChart');
  if (planWeekChartInst) planWeekChartInst.destroy();
  planWeekChartInst = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: WEEKDAYS,
      datasets: [
        {
          label: 'کالری روز',
          data: perDay.map(t => Math.round(t.calories)),
          backgroundColor: perDay.map(t => t.calories > g.calories ? 'rgba(193,80,46,.75)' : 'rgba(216,161,59,.75)'),
          borderRadius: 6, maxBarThickness: 34
        },
        {
          label: 'هدف کالری',
          data: WEEKDAYS.map(() => g.calories),
          type: 'line', borderColor: '#8ca06e', borderDash: [6, 4], pointRadius: 0, borderWidth: 2
        }
      ]
    },
    options: chartBaseOptions('kcal')
  });

  const totalWeek = perDay.reduce((a, t) => ({ calories: a.calories + t.calories, protein: a.protein + t.protein, carbs: a.carbs + t.carbs, fat: a.fat + t.fat }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  const avg = { calories: totalWeek.calories / 7, protein: totalWeek.protein / 7, carbs: totalWeek.carbs / 7, fat: totalWeek.fat / 7 };
  const summary = document.getElementById('planWeekSummary');
  summary.innerHTML = `
    <table>
      <tbody>
        <tr><td>مجموع کالری هفته</td><td class="num">${fmtNum(totalWeek.calories, 0)} kcal</td></tr>
        <tr><td>میانگین کالری روزانه</td><td class="num">${fmtNum(avg.calories, 0)} kcal</td></tr>
        <tr><td>میانگین پروتئین روزانه</td><td class="num">${fmtNum(avg.protein, 1)} g</td></tr>
        <tr><td>میانگین کربوهیدرات روزانه</td><td class="num">${fmtNum(avg.carbs, 1)} g</td></tr>
        <tr><td>میانگین چربی روزانه</td><td class="num">${fmtNum(avg.fat, 1)} g</td></tr>
        <tr><td>اختلاف میانگین با هدف کالری</td><td class="num" style="color:${avg.calories > g.calories ? 'var(--rust)' : 'var(--sage)'};">${avg.calories > g.calories ? '+' : ''}${fmtNum(avg.calories - g.calories, 0)} kcal</td></tr>
      </tbody>
    </table>`;
}

function renderPlanPage() {
  ensurePlanDefaults();
  renderPlanSelect();
  renderPlanDayTabs();
  renderPlanDayTable();
  renderPlanWeekChartAndSummary();
}

function initPlanPage() {
  document.getElementById('newPlanBtn').addEventListener('click', () => {
    const name = prompt('نام برنامه جدید را وارد کنید:', 'برنامه جدید');
    if (!name) return;
    const p = { id: uid('plan'), name: name.trim(), days: {} };
    WEEKDAYS.forEach(d => p.days[d] = []);
    state.plans.push(p);
    currentPlanId = p.id;
    saveState();
    renderPlanPage();
    toast('برنامه جدید ساخته شد');
  });

  document.getElementById('planSelect').addEventListener('change', (e) => {
    currentPlanId = e.target.value;
    currentPlanDay = WEEKDAYS[0];
    renderPlanPage();
  });

  document.getElementById('renamePlanBtn').addEventListener('click', () => {
    const plan = currentPlan();
    if (!plan) return;
    document.getElementById('renameInput').value = plan.name;
    document.getElementById('renameModal').classList.add('open');
  });
  document.getElementById('renameForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const plan = currentPlan();
    plan.name = document.getElementById('renameInput').value.trim() || plan.name;
    saveState();
    document.getElementById('renameModal').classList.remove('open');
    renderPlanSelect();
    toast('نام برنامه به‌روزرسانی شد');
  });

  document.getElementById('deletePlanBtn').addEventListener('click', () => {
    if (state.plans.length <= 1) { toast('حداقل باید یک برنامه وجود داشته باشد'); return; }
    const plan = currentPlan();
    if (!confirm(`برنامه «${plan.name}» حذف شود؟`)) return;
    state.plans = state.plans.filter(p => p.id !== plan.id);
    currentPlanId = state.plans[0].id;
    saveState();
    renderPlanPage();
    toast('برنامه حذف شد');
  });

  document.getElementById('planFoodSearch').addEventListener('input', (e) => {
    const food = findFoodByName(e.target.value);
    document.getElementById('planQtyLabel').textContent = qtyLabelFor(food);
  });

  document.getElementById('planItemForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const food = findFoodByName(document.getElementById('planFoodSearch').value);
    if (!food) { toast('ماده غذایی در پایگاه داده یافت نشد'); return; }
    const qty = parseFloat(document.getElementById('planQty').value) || 0;
    const plan = currentPlan();
    plan.days[currentPlanDay].push({
      id: uid('pi'), meal: document.getElementById('planMeal').value,
      foodId: food.id, foodName: food.name, qty
    });
    saveState();
    e.target.reset();
    document.getElementById('planQty').value = 1;
    renderPlanDayTable();
    renderPlanWeekChartAndSummary();
    toast(`آیتم به ${currentPlanDay} اضافه شد`);
  });
}

/* ============================================================
   ANALYSIS PAGE
   ============================================================ */
let trendChartInst = null, macroDonutInst = null, weightChartInst = null;

function chartBaseOptions(unit) {
  return {
    responsive: true, maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { labels: { color: '#a79c86', font: { family: 'Vazirmatn' } } },
      tooltip: { rtl: true, titleFont: { family: 'Vazirmatn' }, bodyFont: { family: 'IBM Plex Mono' } }
    },
    scales: {
      x: { ticks: { color: '#776d58', font: { family: 'Vazirmatn', size: 11 } }, grid: { color: 'rgba(255,255,255,.04)' } },
      y: { ticks: { color: '#776d58', font: { family: 'IBM Plex Mono', size: 11 } }, grid: { color: 'rgba(255,255,255,.06)' }, title: unit ? { display: true, text: unit, color: '#776d58' } : undefined }
    }
  };
}

function datesInRange(rangeVal) {
  const allDates = Array.from(new Set(state.dailyLog.map(e => e.date))).sort();
  if (!allDates.length) return [];
  if (rangeVal === 'all') return allDates;
  const n = parseInt(rangeVal, 10);
  const end = new Date(todayISO() + 'T00:00:00');
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(end);
    d.setDate(d.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

function renderAnalysis() {
  const range = document.getElementById('analysisRange').value;
  const dates = datesInRange(range);
  const g = state.goals;

  const perDate = dates.map(d => ({ date: d, totals: sumEntries(entriesForDate(d)) }));
  const daysWithData = perDate.filter(p => p.totals.calories > 0);

  const avgCal = daysWithData.length ? daysWithData.reduce((a, p) => a + p.totals.calories, 0) / daysWithData.length : 0;
  const avgProt = daysWithData.length ? daysWithData.reduce((a, p) => a + p.totals.protein, 0) / daysWithData.length : 0;
  const goalHits = daysWithData.filter(p => g.calories > 0 && Math.abs(p.totals.calories - g.calories) <= g.calories * 0.1).length;

  document.getElementById('anAvgCal').innerHTML = `${fmtNum(avgCal, 0)} <small>kcal</small>`;
  document.getElementById('anAvgProt').innerHTML = `${fmtNum(avgProt, 1)} <small>g</small>`;
  document.getElementById('anGoalHit').innerHTML = `${goalHits} <small>/ ${daysWithData.length} روز</small>`;

  // trend chart
  const ctx = document.getElementById('trendChart');
  if (trendChartInst) trendChartInst.destroy();
  trendChartInst = new Chart(ctx, {
    type: 'line',
    data: {
      labels: perDate.map(p => fmtDateDisplay(p.date)),
      datasets: [
        { label: 'کالری مصرفی', data: perDate.map(p => Math.round(p.totals.calories)), borderColor: '#d8a13b', backgroundColor: 'rgba(216,161,59,.15)', fill: true, tension: .3, pointRadius: 2 },
        { label: 'هدف کالری', data: perDate.map(() => g.calories), borderColor: '#8ca06e', borderDash: [6, 4], pointRadius: 0, borderWidth: 2 }
      ]
    },
    options: chartBaseOptions('kcal')
  });

  // macro donut (avg over days with data)
  const macroCtx = document.getElementById('macroDonut');
  const totalP = daysWithData.reduce((a, p) => a + p.totals.protein, 0);
  const totalC = daysWithData.reduce((a, p) => a + p.totals.carbs, 0);
  const totalF = daysWithData.reduce((a, p) => a + p.totals.fat, 0);
  const kcalP = totalP * 4, kcalC = totalC * 4, kcalF = totalF * 9;
  if (macroDonutInst) macroDonutInst.destroy();
  macroDonutInst = new Chart(macroCtx, {
    type: 'doughnut',
    data: {
      labels: ['پروتئین', 'کربوهیدرات', 'چربی'],
      datasets: [{ data: [kcalP, kcalC, kcalF], backgroundColor: ['#8ca06e', '#d8a13b', '#c1502e'], borderColor: '#211d15', borderWidth: 2 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#a79c86', font: { family: 'Vazirmatn' } } } } }
  });

  // weight chart
  const wLog = state.weightLog.slice().sort((a, b) => a.date.localeCompare(b.date));
  const wCtx = document.getElementById('weightChart');
  if (weightChartInst) weightChartInst.destroy();
  weightChartInst = new Chart(wCtx, {
    type: 'line',
    data: {
      labels: wLog.map(w => fmtDateDisplay(w.date)),
      datasets: [
        { label: 'وزن (kg)', data: wLog.map(w => w.weight), borderColor: '#6e93a8', backgroundColor: 'rgba(110,147,168,.15)', fill: true, tension: .3, pointRadius: 3 },
        { label: 'هدف وزن', data: wLog.map(() => g.weight), borderColor: '#d8a13b', borderDash: [6, 4], pointRadius: 0, borderWidth: 2 }
      ]
    },
    options: chartBaseOptions('kg')
  });

  // top foods table within range
  const inRangeSet = new Set(dates);
  const agg = {};
  state.dailyLog.filter(e => inRangeSet.has(e.date)).forEach(e => {
    if (!agg[e.foodName]) agg[e.foodName] = { name: e.foodName, count: 0, calories: 0 };
    agg[e.foodName].count += 1;
    agg[e.foodName].calories += Number(e.calories) || 0;
  });
  const top = Object.values(agg).sort((a, b) => b.calories - a.calories).slice(0, 8);
  const topWrap = document.getElementById('topFoodsTable');
  if (!top.length) {
    topWrap.innerHTML = `<div class="empty-state">داده‌ای در این بازه ثبت نشده است.</div>`;
  } else {
    topWrap.innerHTML = `<table>
      <thead><tr><th>ماده غذایی</th><th>تعداد دفعات</th><th>مجموع کالری</th></tr></thead>
      <tbody>${top.map(t => `<tr><td>${escapeHtml(t.name)}</td><td class="num">${t.count}</td><td class="num">${fmtNum(t.calories, 0)}</td></tr>`).join('')}</tbody>
    </table>`;
  }
}

function initAnalysis() {
  document.getElementById('analysisRange').addEventListener('change', renderAnalysis);
}

/* ============================================================
   SETTINGS PAGE
   ============================================================ */
function renderWeightTable() {
  const wrap = document.getElementById('weightTable');
  const list = state.weightLog.slice().sort((a, b) => b.date.localeCompare(a.date));
  if (!list.length) { wrap.innerHTML = `<div class="empty-state">هنوز وزنی ثبت نشده.</div>`; return; }
  wrap.innerHTML = `<table><tbody>
    ${list.map(w => `<tr><td>${fmtDateDisplay(w.date)}</td><td class="num">${fmtNum(w.weight, 1)} kg</td><td><button class="icon-btn" data-del-weight="${w.date}">✕</button></td></tr>`).join('')}
  </tbody></table>`;
  wrap.querySelectorAll('[data-del-weight]').forEach(b => b.addEventListener('click', () => {
    state.weightLog = state.weightLog.filter(w => w.date !== b.dataset.delWeight);
    saveState();
    renderWeightTable();
  }));
}

function renderSettings() {
  const g = state.goals;
  document.getElementById('goalCal').value = g.calories;
  document.getElementById('goalProt').value = g.protein;
  document.getElementById('goalCarb').value = g.carbs;
  document.getElementById('goalFat').value = g.fat;
  document.getElementById('goalWeight').value = g.weight;
  const latestWeight = state.weightLog.slice().sort((a, b) => b.date.localeCompare(a.date))[0];
  document.getElementById('goalCurrentWeight').value = latestWeight ? latestWeight.weight : '';
  document.getElementById('weightDate').value = todayISO();
  renderWeightTable();
}

function upsertWeight(date, weight) {
  const existing = state.weightLog.find(w => w.date === date);
  if (existing) existing.weight = weight;
  else state.weightLog.push({ date, weight });
}

function initSettings() {
  document.getElementById('goalsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.goals = {
      calories: parseFloat(document.getElementById('goalCal').value) || 0,
      protein: parseFloat(document.getElementById('goalProt').value) || 0,
      carbs: parseFloat(document.getElementById('goalCarb').value) || 0,
      fat: parseFloat(document.getElementById('goalFat').value) || 0,
      weight: parseFloat(document.getElementById('goalWeight').value) || 0
    };
    const cw = document.getElementById('goalCurrentWeight').value;
    if (cw) upsertWeight(todayISO(), parseFloat(cw));
    saveState();
    renderWeightTable();
    toast('اهداف ذخیره شد');
  });

  document.getElementById('weightForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('weightDate').value || todayISO();
    const val = parseFloat(document.getElementById('weightVal').value);
    if (isNaN(val)) return;
    upsertWeight(date, val);
    saveState();
    e.target.reset();
    document.getElementById('weightDate').value = todayISO();
    renderWeightTable();
    toast('وزن ثبت شد');
  });

  document.getElementById('exportJsonBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `tarazu-backup-${todayISO()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    toast('فایل پشتیبان دانلود شد');
  });

  document.getElementById('importJsonBtn').addEventListener('click', () => document.getElementById('importJsonFile').click());
  document.getElementById('importJsonFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!confirm('ورودی داده جایگزین تمام اطلاعات فعلی می‌شود. ادامه می‌دهید؟')) return;
        state = {
          foodDB: parsed.foodDB || defaultState().foodDB,
          dailyLog: parsed.dailyLog || [],
          plans: parsed.plans || [],
          weightLog: parsed.weightLog || [],
          goals: Object.assign({}, defaultState().goals, parsed.goals || {})
        };
        saveState();
        refreshFoodDatalist();
        renderSettings();
        toast('داده‌ها با موفقیت بازیابی شد');
      } catch (err) {
        alert('فایل JSON معتبر نیست.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  document.getElementById('exportCsvBtn').addEventListener('click', () => {
    const header = ['تاریخ', 'وعده', 'ماده غذایی', 'مقدار', 'کالری', 'پروتئین', 'کربوهیدرات', 'چربی', 'یادداشت'];
    const rows = state.dailyLog.slice().sort((a, b) => a.date.localeCompare(b.date)).map(e => [
      e.date, e.meal, e.foodName, e.qty, Math.round(e.calories), e.protein, e.carbs, e.fat, e.note || ''
    ]);
    const csv = '\uFEFF' + [header, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `tarazu-daily-log-${todayISO()}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    toast('فایل CSV دانلود شد');
  });

  document.getElementById('resetDataBtn').addEventListener('click', () => {
    if (!confirm('همه داده‌ها (ثبت روزانه، پایگاه غذایی سفارشی، برنامه‌ها، اهداف) حذف می‌شود. مطمئن هستید؟')) return;
    if (!confirm('این عمل غیرقابل بازگشت است. برای تایید نهایی دوباره تایید کنید.')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    saveState();
    refreshFoodDatalist();
    renderAll();
    toast('همه داده‌ها بازنشانی شد');
  });
}

/* ============================================================
   INIT
   ============================================================ */
function renderAll() {
  renderDashboard();
  refreshFoodDatalist();
}

function init() {
  initNav();
  initModals();
  initFoodDbPage();
  initLogPage();
  initDashboard();
  initPlanPage();
  initAnalysis();
  initSettings();

  refreshFoodDatalist();
  renderDashboard();
  document.getElementById('todayPill').textContent = fmtDateDisplay(todayISO());
}

document.addEventListener('DOMContentLoaded', init);
