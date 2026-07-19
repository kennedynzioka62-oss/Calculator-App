const display = document.getElementById('display');
const clearBtn = document.getElementById('clear');
const deleteBtn = document.getElementById('delete');
const buttons = document.querySelectorAll('.btn:not(.clear):not(#delete)');

function applyPercentage(expression) {
    return expression.replace(/(\d+(?:\.\d+)?)$/g, match => String(parseFloat(match) / 100));
}

deleteBtn.addEventListener('click', () => {
    if (display.value === 'Error') {
        display.value = '';
    } else {
        display.value = display.value.slice(0, -1);
    }
});

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        if (!value) return;

        if (value === '=') {
            try {
                display.value = eval(display.value);
            } catch (error) {
                display.value = 'Error';
            }
        } else if (value === '%') {
            if (display.value.trim() === '') return;
            display.value = applyPercentage(display.value);
        } else if (value === 'DEL') {
            if (display.value === 'Error') {
                display.value = '';
            } else {
                display.value = display.value.slice(0, -1);
            }
        } else {
            display.value += value;
        }
    });
});

clearBtn.addEventListener('click', () => {
    display.value = '';
});