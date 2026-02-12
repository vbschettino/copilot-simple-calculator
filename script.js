class Calculator {
    constructor(displayElement) {
        this.displayElement = displayElement;
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.shouldResetDisplay = false;
    }

    updateDisplay() {
        this.displayElement.textContent = this.currentValue;
    }

    appendDigit(digit) {
        if (this.shouldResetDisplay) {
            this.currentValue = digit;
            this.shouldResetDisplay = false;
        } else {
            this.currentValue = this.currentValue === '0' ? digit : this.currentValue + digit;
        }
        this.updateDisplay();
    }

    setOperator(op) {
        if (this.operator !== null) {
            this.calculate();
        }
        this.previousValue = this.currentValue;
        this.operator = op;
        this.shouldResetDisplay = true;
    }

    calculate() {
        if (this.operator === null || this.shouldResetDisplay) {
            return;
        }

        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue);
        let result;

        switch (this.operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                result = current !== 0 ? prev / current : 0;
                break;
            default:
                return;
        }

        this.currentValue = result.toString();
        this.operator = null;
        this.shouldResetDisplay = true;
        this.updateDisplay();
    }
}

const display = document.getElementById('display');
const calculator = new Calculator(display);

document.querySelectorAll('[data-value]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendDigit(button.dataset.value);
    });
});

document.querySelectorAll('[data-operator]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.setOperator(button.dataset.operator);
    });
});

document.getElementById('equals').addEventListener('click', () => {
    calculator.calculate();
});
