const calcBmiBtn = document.getElementById("calcBmiBtn");
const historyBmi = document.getElementById("historyBmi");
const currentBmi = document.getElementById("currentBmi");
const clearHistory = document.getElementById("clearHistory");
const msg = document.getElementById("msg");
const history = [];

const calcBmi = (weight, height) => {
    const bmi = weight / height ** 2;
    const category = bmi < 18.5 ? "Underweight"
        : bmi >= 18.5 && bmi <= 24.9 ? "Normal weight"
        : bmi >= 25.0 && bmi <= 29.9 ? "Overweight"
        : "Obese";

    history.push({ weight, height, bmi: bmi.toFixed(1), category });
};

calcBmiBtn.addEventListener("click", function() {

    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);

    if (isNaN(weight) 
        || isNaN(height) 
        || weight <= 0 
        || height <= 0 
        ) {
        msg.textContent = "Please enter a valid number";
    } else {
        msg.textContent = "";
        calcBmi(weight, height);
    };

    const lastEntry = history[history.length - 1];
    currentBmi.innerHTML = `
    <p id="smaller">Your BMI</p> <p id="bmiDisplay" class="green">${lastEntry.bmi}</p> <p id="categoryDisplay" class="green">${lastEntry.category}</p>
    `;

    const reverseHistory = history.slice().reverse();
    historyBmi.innerHTML = reverseHistory
        .map(report => `
            <li>
                ${report.weight}kg &nbsp;&nbsp;  <span class="seperator">|</span> &nbsp;&nbsp;  ${report.height}m &nbsp;&nbsp; <span class="seperator">|</span> &nbsp;&nbsp; ${report.bmi} &nbsp;&nbsp; <span class="seperator">|</span> &nbsp;&nbsp; ${report.category}
            </li>
            `)
        .join("");
});

clearHistory.addEventListener("click", function() {

    history.length = 0;
    historyBmi.innerHTML = "";
    currentBmi.innerHTML = "";
})


