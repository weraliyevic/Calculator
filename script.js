const display = document.getElementById('display');
let currentInput = '0';

function updateDisplay() {
    display.textContent = currentInput;
}

function append(value) {
    if (currentInput === '0' && value !== '.') {
        currentInput = value;
    } else {
        const last = currentInput.slice(-1);
        if (['+', '-', '*', '/'].includes(last) && ['+', '-', '*', '/'].includes(value)) {
            currentInput = currentInput.slice(0, -1) + value;
        } else {
            currentInput += value;
        }
    }
    updateDisplay();
}

function clearAll() {
    currentInput = '0';
    updateDisplay();
}

function back() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function calc() {
    try {
        let expr = currentInput
            .replace(/×/g, '*')
            .replace(/÷/g, '/');
        let result = Function('"use strict"; return (' + expr + ')')();
        currentInput = String(isFinite(result) ? (result % 1 === 0 ? result : parseFloat(result.toFixed(10))) : 'Error');
    } catch {
        currentInput = 'Error';
    }
    updateDisplay();
}

// Tugma bosish
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
        const val = btn.dataset.value;
        btn.classList.add('pressed');
        setTimeout(() => btn.classList.remove('pressed'), 150);

        if (val === 'C') clearAll();
        else if (val === '⌫') back();
        else if (val === '=') calc();
        else append(val);
    });
});

// Klaviatura
document.addEventListener('keydown', e => {
    let val = null;
    if (/^[0-9]$/.test(e.key)) val = e.key;
    else if (e.key === '.') val = '.';
    else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') val = e.key;
    else if (e.key === 'Enter' || e.key === '=') val = '=';
    else if (e.key === 'Backspace') val = '⌫';
    else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') val = 'C';
    else return;

    e.preventDefault();

    // Tugmani simulyatsiya qilish
    const btn = [...document.querySelectorAll('button')].find(b => b.dataset.value === val);
    if (btn) {
        btn.classList.add('pressed');
        setTimeout(() => btn.classList.remove('pressed'), 150);
    }

    if (val === 'C') clearAll();
    else if (val === '⌫') back();
    else if (val === '=') calc();
    else if (val !== null) append(val);
});