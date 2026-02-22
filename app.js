/* =============================================
   CONVERSOR DE UNIDADES — APP LOGIC
   ============================================= */

// ── Data: units per category ──────────────────
const categories = {
    longitud: {
        label: 'Longitud',
        units: {
            metro: { label: 'Metro (m)', factor: 1 },
            kilometro: { label: 'Kilómetro (km)', factor: 0.001 },
            centimetro: { label: 'Centímetro (cm)', factor: 100 },
            milimetro: { label: 'Milímetro (mm)', factor: 1000 },
            milla: { label: 'Milla (mi)', factor: 0.000621371 },
            yarda: { label: 'Yarda (yd)', factor: 1.09361 },
            pie: { label: 'Pie (ft)', factor: 3.28084 },
            pulgada: { label: 'Pulgada (in)', factor: 39.3701 },
            milla_nautica: { label: 'Milla náutica', factor: 0.000539957 },
        },
        quickRef: [
            { from: 'metro', to: 'pie', value: 1 },
            { from: 'metro', to: 'pulgada', value: 1 },
            { from: 'kilometro', to: 'milla', value: 1 },
            { from: 'centimetro', to: 'pulgada', value: 2.54 },
        ],
    },

    peso: {
        label: 'Peso',
        units: {
            kilogramo: { label: 'Kilogramo (kg)', factor: 1 },
            gramo: { label: 'Gramo (g)', factor: 1000 },
            miligramo: { label: 'Miligramo (mg)', factor: 1e6 },
            tonelada: { label: 'Tonelada (t)', factor: 0.001 },
            libra: { label: 'Libra (lb)', factor: 2.20462 },
            onza: { label: 'Onza (oz)', factor: 35.274 },
            stone: { label: 'Stone (st)', factor: 0.157473 },
        },
        quickRef: [
            { from: 'kilogramo', to: 'libra', value: 1 },
            { from: 'kilogramo', to: 'onza', value: 1 },
            { from: 'gramo', to: 'onza', value: 28.35 },
            { from: 'tonelada', to: 'kilogramo', value: 1 },
        ],
    },

    temperatura: {
        label: 'Temperatura',
        units: {
            celsius: { label: 'Celsius (°C)', special: true },
            fahrenheit: { label: 'Fahrenheit (°F)', special: true },
            kelvin: { label: 'Kelvin (K)', special: true },
            rankine: { label: 'Rankine (°R)', special: true },
        },
        quickRef: [
            { from: 'celsius', to: 'fahrenheit', value: 0 },
            { from: 'celsius', to: 'fahrenheit', value: 100 },
            { from: 'celsius', to: 'kelvin', value: 0 },
            { from: 'celsius', to: 'fahrenheit', value: 37 },
        ],
    },
};

// ── Temperature conversion ─────────────────────
function convertTemperature(value, from, to) {
    if (from === to) return value;

    // to Celsius first
    let celsius;
    switch (from) {
        case 'celsius': celsius = value; break;
        case 'fahrenheit': celsius = (value - 32) * 5 / 9; break;
        case 'kelvin': celsius = value - 273.15; break;
        case 'rankine': celsius = (value - 491.67) * 5 / 9; break;
    }

    // from Celsius to target
    switch (to) {
        case 'celsius': return celsius;
        case 'fahrenheit': return celsius * 9 / 5 + 32;
        case 'kelvin': return celsius + 273.15;
        case 'rankine': return (celsius + 273.15) * 9 / 5;
    }
}

// ── General conversion (factor-based) ─────────
function convertFactorBased(value, fromUnit, toUnit, units) {
    // Convert to base unit, then to target
    const inBase = value / units[fromUnit].factor;
    return inBase * units[toUnit].factor;
}

// ── State ─────────────────────────────────────
let currentCategory = 'longitud';

// ── DOM helpers ───────────────────────────────
const inputEl = () => document.getElementById('input-value');
const fromEl = () => document.getElementById('from-unit');
const toEl = () => document.getElementById('to-unit');
const resultEl = () => document.getElementById('result-value');
const formulaEl = () => document.getElementById('result-formula');
const errorEl = () => document.getElementById('error-msg');
const quickGridEl = () => document.getElementById('quick-grid');

// ── Populate unit selects ──────────────────────
function populateSelects(category) {
    const units = categories[category].units;
    const keys = Object.keys(units);

    [fromEl(), toEl()].forEach((sel, idx) => {
        sel.innerHTML = '';
        keys.forEach(k => {
            const opt = document.createElement('option');
            opt.value = k;
            opt.textContent = units[k].label;
            sel.appendChild(opt);
        });
        // default: from=first, to=second
        sel.value = keys[idx === 0 ? 0 : 1];
    });
}

// ── Category switch ────────────────────────────
function switchCategory(category) {
    currentCategory = category;

    // Toggle active tab
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });

    populateSelects(category);
    buildQuickGrid(category);

    // Clear input and result
    inputEl().value = '';
    inputEl().classList.remove('error');
    errorEl().textContent = '';
    resultEl().textContent = '—';
    formulaEl().textContent = '';

    // Re-run convert if there's already a value
    if (inputEl().value) convert();
}

// ── Validation ────────────────────────────────
function validate(raw) {
    if (raw === '' || raw === null) {
        return { ok: false, msg: 'Ingresa un valor numérico.' };
    }
    const num = parseFloat(raw);
    if (isNaN(num)) {
        return { ok: false, msg: 'El valor no es un número válido.' };
    }

    // Temperature-specific absolute zero checks
    if (currentCategory === 'temperatura') {
        const from = fromEl().value;
        const limits = {
            celsius: -273.15,
            fahrenheit: -459.67,
            kelvin: 0,
            rankine: 0,
        };
        if (num < limits[from]) {
            return { ok: false, msg: `Valor por debajo del cero absoluto para ${from}.` };
        }
    }

    // Weight / length must be ≥ 0
    if ((currentCategory === 'peso' || currentCategory === 'longitud') && num < 0) {
        return { ok: false, msg: 'El valor no puede ser negativo.' };
    }

    return { ok: true, value: num };
}

// ── Main convert function ─────────────────────
function convert() {
    const raw = inputEl().value.trim();
    const from = fromEl().value;
    const to = toEl().value;
    const cat = categories[currentCategory];

    const { ok, msg, value } = validate(raw);

    if (!ok) {
        inputEl().classList.add('error');
        errorEl().textContent = raw === '' ? '' : msg;
        resultEl().textContent = '—';
        formulaEl().textContent = '';
        return;
    }

    inputEl().classList.remove('error');
    errorEl().textContent = '';

    let result;
    if (currentCategory === 'temperatura') {
        result = convertTemperature(value, from, to);
    } else {
        result = convertFactorBased(value, from, to, cat.units);
    }

    // Format result nicely
    const formatted = formatNumber(result);
    animateResult(formatted);
    formulaEl().textContent = buildFormula(value, from, to, result, cat.units);
}

// ── Format number ───────────────────────────
function formatNumber(num) {
    if (Math.abs(num) >= 1e9 || (Math.abs(num) < 1e-4 && num !== 0)) {
        return num.toExponential(4);
    }
    // Up to 6 significant decimals, strip trailing zeros
    return parseFloat(num.toPrecision(9)).toLocaleString('es-MX', {
        maximumFractionDigits: 6,
    });
}

// ── Build formula label ───────────────────────
function buildFormula(inputVal, from, to, result, units) {
    if (from === to) return '(misma unidad)';
    const fromLabel = units ? units[from].label.split(' ')[0] : from;
    const toLabel = units ? units[to].label.split(' ')[0] : to;
    return `${inputVal} ${fromLabel} = ${formatNumber(result)} ${toLabel}`;
}

// ── Animate result ─────────────────────────────
function animateResult(text) {
    const el = resultEl();
    el.classList.remove('animate');
    // Force reflow
    void el.offsetWidth;
    el.textContent = text;
    el.classList.add('animate');
}

// ── Swap units ────────────────────────────────
function swapUnits() {
    const fromVal = fromEl().value;
    const toVal = toEl().value;
    fromEl().value = toVal;
    toEl().value = fromVal;
    convert();
}

// ── Quick conversion grid ─────────────────────
function buildQuickGrid(category) {
    const grid = quickGridEl();
    const cat = categories[category];
    grid.innerHTML = '';

    cat.quickRef.forEach(ref => {
        const item = document.createElement('div');
        item.className = 'quick-item';
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');

        let result;
        if (category === 'temperatura') {
            result = convertTemperature(ref.value, ref.from, ref.to);
        } else {
            result = convertFactorBased(ref.value, ref.from, ref.to, cat.units);
        }

        const fromLabel = Object.keys(cat.units[ref.from].label.split(' ')).length
            ? cat.units[ref.from].label.split('(')[1]?.replace(')', '') || ref.from
            : ref.from;
        const toLabel = cat.units[ref.to].label.split('(')[1]?.replace(')', '') || ref.to;

        item.innerHTML = `
      <span class="quick-item-label">${ref.value} ${fromLabel} →</span>
      <span class="quick-item-value">${formatNumber(result)} ${toLabel}</span>
    `;

        // Click to fill inputs
        const handler = () => {
            inputEl().value = ref.value;
            fromEl().value = ref.from;
            toEl().value = ref.to;
            convert();
        };
        item.addEventListener('click', handler);
        item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handler(); });

        grid.appendChild(item);
    });
}

// ── Keyboard shortcut: Enter to convert ───────
document.addEventListener('keydown', e => {
    if (e.key === 'Enter') convert();
});

// ── Init ──────────────────────────────────────
(function init() {
    switchCategory('longitud');
})();
