let currentVal = "";
let lastAnswer = "";
let mode = "RAD";
let shouldReset = false;

const display = document.getElementById('calc-display');
const buttons = document.querySelectorAll('.btn:not(.ignore-button)');

buttons.forEach(button => {
    button.addEventListener('click', function () {
        const value = button.innerText;
        if(button.classList.contains("ignore-button")) return;
        if (value === "AC") {
            currentVal = "";
            display.value = "";
            shouldReset = false;
        } else if (value === "=") {
            evaluateResult();
        } else if (value === "Ans") {
            currentVal = lastAnswer;
            display.value = currentVal;
            shouldReset = false;
        } else if (value === "EXP") {
            currentVal += "e";
            display.value = currentVal;
        } else if (value === "Rad") {
            mode = "RAD";
            alert("Mode: Radians");
        } else if (value === "Deg") {
            mode = "DEG";
            alert("Mode: Degrees");
        } else {
            if (shouldReset){
                currentVal = "";
                display.value = "";
                shouldReset = false;
            }
            currentVal += value;
            display.value = currentVal;
        }
    });
});

function toggleScientific() {
    const sci = document.getElementById("scientific-buttons");
    const btn = document.querySelector("button[onclick='toggleScientific()']");
    const isHidden = sci.style.display === "none";
    sci.style.display = isHidden ? "block" : "none";
    btn.innerText = isHidden ? "Hide Scientific" : "Show Scientific";
}

function toggleHistory() {
    const history = document.getElementById("history-section");
    const btn = document.querySelector("button[onclick='toggleHistory()']");
    const isHidden = history.style.display === "none";
    history.style.display = isHidden ? "block" : "none";
    btn.innerText = isHidden ? "Hide History" : "Show History";
}

function evaluateResult() {
    try {
        let expression = currentVal;

        let convertedVal = expression
            .replaceAll("×", "*")
            .replaceAll("÷", "/")
            .replaceAll("%", "*0.01")
            .replaceAll("π", "Math.PI")
            .replaceAll("e", "Math.E")
            .replaceAll("√", "Math.sqrt")
            .replaceAll("sin", "Math.sin")
            .replaceAll("cos", "Math.cos")
            .replaceAll("tan", "Math.tan")
            .replaceAll("ln", "Math.log")
            .replaceAll("log", "Math.log10")
            .replaceAll("xʸ", "**")
            .replaceAll("Ans", lastAnswer);

        convertedVal = convertedVal.replaceAll(/(\d+)!/g, (_, num) => {
            let n = parseInt(num);
            let fact = 1;
            for (let i = 2; i <= n; i++) fact *= i;
            return fact;
        });

        if (mode === "DEG") {
            convertedVal = convertedVal
                .replaceAll(/Math\.sin\(([^)]+)\)/g, (_, angle) => `Math.sin((${angle}) * Math.PI / 180)`)
                .replaceAll(/Math\.cos\(([^)]+)\)/g, (_, angle) => `Math.cos((${angle}) * Math.PI / 180)`)
                .replaceAll(/Math\.tan\(([^)]+)\)/g, (_, angle) => `Math.tan((${angle}) * Math.PI / 180)`);
        }

        const result = eval(convertedVal);
        lastAnswer = result.toString();
        display.value = lastAnswer;
        addToHistory(expression, result);
        shouldReset = true;
    } catch (err) {
        currentVal = "";
        display.value = "ERROR";
    }
}

function addToHistory(expression, result) {
    const historyList = document.getElementById("history-list");
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.innerHTML = `<span>${expression}</span><span>= ${result}</span>`;
    historyList.prepend(li);
}

