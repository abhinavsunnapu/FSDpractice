// Calculator functionality
document.addEventListener('DOMContentLoaded', function() {
    display = document.getElementById('display');
});
let expression = '';

function appendNumber(num) {
    expression += num;
    display.value = expression;
}

function appendOperator(op) {
    if (expression && expression[expression.length - 1] !== op) {
        expression += op;
        display.value = expression;
    }
}

function clearDisplay() {
    expression = '';
    display.value = '';
}

function deleteLast() {
    expression = expression.slice(0, -1);
    display.value = expression;
}

function calculate() {
    try {
        expression = eval(expression).toString();
        display.value = expression;
    } catch (error) {
        display.value = 'Error';
        expression = '';
    }
}

// HTML Structure
document.addEventListener('DOMContentLoaded', function() {
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                margin: 0;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                font-family: 'Arial', sans-serif;
            }
            
            .calculator {
                background: #2d3436;
                border-radius: 20px;
                padding: 20px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                width: 320px;
            }
            
            .display {
                width: 100%;
                padding: 20px;
                margin-bottom: 20px;
                font-size: 2em;
                border: none;
                border-radius: 10px;
                background: #636e72;
                color: #fff;
                text-align: right;
                font-weight: bold;
                box-sizing: border-box;
            }
            
            .buttons {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 10px;
            }
            
            button {
                padding: 20px;
                font-size: 1.5em;
                border: none;
                border-radius: 10px;
                cursor: pointer;
                font-weight: bold;
                transition: transform 0.1s, box-shadow 0.1s;
            }
            
            button:active {
                transform: scale(0.95);
            }
            
            .number {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
            }
            
            .operator {
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                color: white;
            }
            
            .equals {
                background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
                color: #2d3436;
                grid-column: span 2;
            }
            
            .clear {
                background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
                color: #2d3436;
            }
            
            .delete {
                background: linear-gradient(135deg, #30cfd0 0%, #330867 100%);
                color: white;
            }
        </style>
    </head>
    <body>
        <div class="calculator">
            <input type="text" id="display" class="display" readonly placeholder="0">
            <div class="buttons">
                <button class="clear" onclick="clearDisplay()">AC</button>
                <button class="delete" onclick="deleteLast()">DEL</button>
                <button class="operator" onclick="appendOperator('/')">/</button>
                <button class="operator" onclick="appendOperator('*')">*</button>
                
                <button class="number" onclick="appendNumber('7')">7</button>
                <button class="number" onclick="appendNumber('8')">8</button>
                <button class="number" onclick="appendNumber('9')">9</button>
                <button class="operator" onclick="appendOperator('-')">-</button>
                
                <button class="number" onclick="appendNumber('4')">4</button>
                <button class="number" onclick="appendNumber('5')">5</button>
                <button class="number" onclick="appendNumber('6')">6</button>
                <button class="operator" onclick="appendOperator('+')">+</button>
                
                <button class="number" onclick="appendNumber('1')">1</button>
                <button class="number" onclick="appendNumber('2')">2</button>
                <button class="number" onclick="appendNumber('3')">3</button>
                <button class="number" onclick="appendNumber('.')">.</button>
                
                <button class="number" onclick="appendNumber('0')" style="grid-column: span 2;">0</button>
                <button class="equals" onclick="calculate()">=</button>
            </div>
        </div>
    </body>
    </html>
    `;
    document.write(html);
});
