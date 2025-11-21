const quizData = [
    // Calculus
    {question: "What is the derivative of x^3?", options: ["3x^2","x^2","3x","x^3"], answer: "3x^2"},
    {question: "The integral of 2x dx is:", options: ["x^2 + C","2x^2","x + C","x^2/2"], answer: "x^2 + C"},
    {question: "lim(x→0) sin(x)/x equals:", options: ["0","1","Infinity","Does not exist"], answer: "1"},
    {question: "Derivative of sin(x) is:", options: ["cos x","-cos x","sin x","-sin x"], answer: "cos x"},
    {question: "Area under y = x from 0 to 2 is:", options: ["2","4","1","0"], answer: "2"},

    // Thermodynamics
    {question: "Which law states energy cannot be created or destroyed?", options: ["First Law","Second Law","Third Law","Zeroth Law"], answer: "First Law"},
    {question: "Entropy is a measure of:", options: ["Energy","Disorder","Pressure","Temperature"], answer: "Disorder"},
    {question: "Work done in a thermodynamic system is:", options: ["Force × Distance","Pressure × Volume Change","Mass × Gravity","Heat × Temperature"], answer: "Pressure × Volume Change"},
    {question: "Efficiency of a Carnot engine depends on:", options: ["Temperature of reservoirs","Pressure","Volume","Time"], answer: "Temperature of reservoirs"},
    {question: "Ideal gas law is:", options: ["PV=nRT","P+V=nRT","PV=nR/T","P=VnRT"], answer: "PV=nRT"}
];

const quizContainer = document.getElementById("quizContainer");
const resultDiv = document.getElementById("result");
const submitBtn = document.getElementById("submitQuiz");

function loadQuiz() {
    let html = "";
    quizData.forEach((q, index) => {
        html += `<div class="quiz-question"><p>${index + 1}. ${q.question}</p>`;
        q.options.forEach(opt => {
            html += `<label><input type="radio" name="q${index}" value="${opt}"> ${opt}</label><br>`;
        });
        html += `</div>`;
    });
    quizContainer.innerHTML = html;
}

submitBtn.addEventListener("click", function() {
    let score = 0;
    quizData.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === q.answer) score++;
    });
    resultDiv.textContent = `You scored ${score} out of ${quizData.length}`;
});

loadQuiz();
