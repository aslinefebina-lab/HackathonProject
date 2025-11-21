/*************** Curriculum Generator ***************/
const topics = {
    calculus: {
        Beginner: ["Limits", "Derivatives Basics", "Functions", "Continuity"],
        Intermediate: ["Chain Rule", "Product Rule", "Integration Basics", "Applications of Derivatives"],
        Advanced: ["Multivariable Calculus", "Differential Equations", "Advanced Integrals", "Series and Sequences"]
    },
    thermodynamics: {
        Beginner: ["Temperature & Heat", "Laws of Thermodynamics", "Work and Energy", "Heat Transfer Basics"],
        Intermediate: ["Entropy", "Thermodynamic Cycles", "Ideal Gas Law Applications", "Specific Heat Calculations"],
        Advanced: ["Statistical Mechanics", "Advanced Thermodynamic Cycles", "Phase Transitions", "Chemical Thermodynamics"]
    }
};

function assessLevel(score){
    if(score <= 3) return "Beginner";
    if(score <= 7) return "Intermediate";
    return "Advanced";
}

function generatePlan(subject, level, style){
    let plan = [];
    let selectedTopics = topics[subject][level];
    for(let day=1; day<=30; day++){
        let topic = selectedTopics[(day-1)%selectedTopics.length];
        plan.push({
            day: day,
            topic: topic,
            resources: [
                `https://www.youtube.com/results?search_query=${topic.replace(' ','+')}`,
                `https://www.khanacademy.org/search?page_search_query=${topic.replace(' ','%20')}`,
                `https://www.google.com/search?q=${topic.replace(' ','+')}`
            ],
            practice: `Write notes and solve 3 questions on: ${topic}`,
            note: `Recommended for ${style} learners.`
        });
    }
    return plan;
}

function renderPlan(plan){
    let html = `<table>
        <thead>
            <tr>
                <th>Day</th>
                <th>Topic</th>
                <th>Resources</th>
                <th>Practice</th>
                <th>Note</th>
            </tr>
        </thead>
        <tbody>`;
    plan.forEach(day=>{
        html += `<tr>
            <td>${day.day}</td>
            <td>${day.topic}</td>
            <td>${day.resources.map(r=>`<a href="${r}" target="_blank">Link</a>`).join('<br>')}</td>
            <td>${day.practice}</td>
            <td>${day.note}</td>
        </tr>`;
    });
    html += `</tbody></table>`;
    document.getElementById("planContainer").innerHTML = html;
}

document.getElementById("quizForm").addEventListener("submit", function(e){
    e.preventDefault();
    const subject = document.getElementById("subject").value;
    const score = parseInt(document.getElementById("score").value);
    const style = document.getElementById("style").value;
    const level = assessLevel(score);
    const plan = generatePlan(subject, level, style);
    renderPlan(plan);
});


/*************** Real-Time Chatbot ***************/
const chatBox = document.getElementById("chatBox");
const userMsgInput = document.getElementById("userMsg");
const sendBtn = document.getElementById("sendBtn");

const knowledgeBase = {
    calculus: {
        "derivative": "A derivative represents rate of change. Try KhanAcademy.",
        "integral": "An integral calculates area under a curve. Check YouTube/KhanAcademy.",
        "limit": "Limits help understand function behavior. Search 'Limits in Calculus'."
    },
    thermodynamics: {
        "entropy": "Entropy measures disorder. Read more on KhanAcademy.",
        "energy": "Energy conservation is the First Law of Thermodynamics.",
        "law": "Laws of Thermodynamics are key principles of energy systems."
    }
};

sendBtn.addEventListener("click", sendMessage);
userMsgInput.addEventListener("keypress", function(e){ if(e.key==="Enter") sendMessage(); });

function appendMessage(msg,sender){
    const div=document.createElement("div");
    div.className=`message ${sender}`;
    div.textContent=msg;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getReply(msg){
    msg = msg.toLowerCase();
    let reply="I am not sure. Try KhanAcademy or YouTube.";
    for(let subject in knowledgeBase){
        for(let keyword in knowledgeBase[subject]){
            if(msg.includes(keyword)){
                reply=knowledgeBase[subject][keyword];
                break;
            }
        }
    }
    return reply;
}

function sendMessage(){
    const msg=userMsgInput.value.trim();
    if(msg==="") return;
    appendMessage(msg,"user");
    userMsgInput.value="";
    appendMessage("...","bot");
    setTimeout(()=>{
        chatBox.lastChild.remove();
        appendMessage(getReply(msg),"bot");
    },800);
}


/*************** MCQ Quiz ***************/
const quizData=[
    {question:"What is the derivative of x²?", options:["2x","x²","x","2"], answer:"2x"},
    {question:"Which law states energy cannot be created/destroyed?", options:["First Law","Second Law","Newton's Law","Third Law"], answer:"First Law"},
    {question:"Integral of 2x dx?", options:["x² + C","2x²","x + C","x²/2"], answer:"x² + C"}
];

const quizContainer=document.getElementById("quizContainer");
const resultDiv=document.getElementById("result");
const submitBtn=document.getElementById("submitQuiz");

function loadQuiz(){
    let html="";
    quizData.forEach((q,index)=>{
        html+=`<div class="quiz-question"><p>${index+1}. ${q.question}</p>`;
        q.options.forEach(opt=>{
            html+=`<label><input type="radio" name="q${index}" value="${opt}"> ${opt}</label><br>`;
        });
        html+="</div>";
    });
    quizContainer.innerHTML=html;
}

submitBtn.addEventListener("click",function(){
    let score=0;
    quizData.forEach((q,index)=>{
        const selected=document.querySelector(`input[name="q${index}"]:checked`);
        if(selected && selected.value===q.answer) score++;
    });
    resultDiv.textContent=`You scored ${score} out of ${quizData.length}`;
});

loadQuiz();
