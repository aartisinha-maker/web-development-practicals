/* Practical 4: Simple JavaScript Calculator Logic */
document.addEventListener('DOMContentLoaded', () => {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const operationButtons = document.querySelectorAll('.op-btn');
    const clearButton = document.getElementById('clear-btn');
    const resultBox = document.getElementById('result-box');

    function displayResult(message, statusClass) {
        resultBox.textContent = message;
        resultBox.className = `result-box ${statusClass}`;
    }

    function calculate(operation) {
        const raw1 = num1Input.value.trim();
        const raw2 = num2Input.value.trim();

        // Handle empty input
        if (raw1 === '' || raw2 === '') {
            displayResult('Error: Please enter both numbers.', 'error');
            return;
        }

        const value1 = Number(raw1);
        const value2 = Number(raw2);

        // Handle invalid numbers
        if (Number.isNaN(value1) || Number.isNaN(value2)) {
            displayResult('Error: Please enter valid numeric values.', 'error');
            return;
        }

        let answer;
        let symbol;

        switch (operation) {
            case 'add':
                answer = value1 + value2;
                symbol = '+';
                break;
            case 'subtract':
                answer = value1 - value2;
                symbol = '-';
                break;
            case 'multiply':
                answer = value1 * value2;
                symbol = '*';
                break;
            case 'divide':
                // Prevent division by zero
                if (value2 === 0) {
                    displayResult('Error: Cannot divide by zero.', 'error');
                    return;
                }
                answer = value1 / value2;
                symbol = '/';
                break;
            default:
                return;
        }

        // Format floating-point results cleanly
        const formattedAnswer = Number.isInteger(answer) ? answer : Number(answer.toFixed(4));
        displayResult(`Result: ${value1} ${symbol} ${value2} = ${formattedAnswer}`, 'success');
    }

    operationButtons.forEach((button) => {
        button.addEventListener('click', () => {
            calculate(button.dataset.op);
        });
    });

    clearButton.addEventListener('click', () => {
        num1Input.value = '';
        num2Input.value = '';
        displayResult('Result will appear here.', '');
        num1Input.focus();
    });
});
