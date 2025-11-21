const chatBox = document.getElementById("chatBox");
const userMsgInput = document.getElementById("userMsg");
const sendBtn = document.getElementById("sendBtn");

// Predefined answers for topics
const knowledgeBase = {
    calculus: {
        "derivative": "A derivative represents the rate of change. Try watching 'Derivative basics' on KhanAcademy.",
        "integral": "An integral calculates area under a curve. Check YouTube or KhanAcademy for tutorials.",
        "limit": "Limits help understand function behavior near points. You can search 'Limits in Calculus'."
    },
    thermodynamics: {
        "entropy": "Entropy measures disorder. Read more about it on KhanAcademy.",
        "energy": "Energy conservation is the First Law of Thermodynamics.",
        "law": "Laws of Thermodynamics are key principles governing energy systems."
    }
};

// Event listeners
sendBtn.addEventListener("click", sendMessage);
userMsgInput.addEventListener("keypress", function(e){
    if(e.key === "Enter") sendMessage();
});

// Append message to chat
function appendMessage(msg, sender){
    const div = document.createElement("div");
    div.className = `message ${sender}`;
    div.textContent = msg;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Simulated AI response
function getReply(msg){
    msg = msg.toLowerCase();
    let reply = "I am not sure. Try searching it on KhanAcademy or YouTube.";

    // Search knowledge base
    for(let subject in knowledgeBase){
        for(let keyword in knowledgeBase[subject]){
            if(msg.includes(keyword)){
                reply = knowledgeBase[subject][keyword];
                break;
            }
        }
    }
    return reply;
}

// Handle sending messages
function sendMessage(){
    const msg = userMsgInput.value.trim();
    if(msg === "") return;
    appendMessage(msg, "user");
    userMsgInput.value = "";

    // Simulate typing delay
    appendMessage("...", "bot");
    setTimeout(() => {
        chatBox.lastChild.remove(); // Remove "..."
        const reply = getReply(msg);
        appendMessage(reply, "bot");
    }, 800); // 0.8 sec delay for realism
}
