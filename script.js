function addMessage(sender, message) {

    let chatBox =
    document.getElementById("chat-box");

    let div =
    document.createElement("div");

    div.className =
    sender === "user"
    ? "user-message"
    : "bot-message";

    div.innerHTML =
    `<strong>${sender}:</strong> ${message}`;

    chatBox.appendChild(div);

    chatBox.scrollTop =
    chatBox.scrollHeight;
}

async function sendMessage() {

    try {

        let input =
        document.getElementById("user-input");

        let message =
        input.value.trim();

        if(!message) return;

        addMessage("You", message);

        input.value = "";

        let response =
        await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type":
                "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        let data =
        await response.json();

        addMessage(
            "Bot",
            data.response
        );

    }
    catch(error){

        console.log(error);

        addMessage(
            "Bot",
            "Connection error. Please check Flask server."
        );
    }
}

function saveChat() {

    localStorage.setItem(
        "chatHistory",
        document.getElementById(
            "chat-box"
        ).innerHTML
    );
}

window.onload = function(){

    let history =
    localStorage.getItem(
        "chatHistory"
    );

    if(history){

        document.getElementById(
            "chat-box"
        ).innerHTML = history;
    }

    let savedHistory =
    localStorage.getItem(
        "faqHistory"
    );

    if(savedHistory){

        chatHistory =
        JSON.parse(savedHistory);

        renderHistory();
    }

    let savedTheme =
    localStorage.getItem(
        "theme"
    );

    if(savedTheme === "light"){

        document.body.classList.add(
            "light-mode"
        );

        document.getElementById(
            "theme-toggle"
        ).checked = true;
    }
}

function toggleTheme() {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")) {

        localStorage.setItem("theme","light");

    } else {

        localStorage.setItem("theme","dark");
    }
}

let chatHistory = [];

function saveHistory(question, answer){

    chatHistory.push({
        question: question,
        answer: answer
    });

    localStorage.setItem(
        "faqHistory",
        JSON.stringify(chatHistory)
    );

    renderHistory();
}

function renderHistory(){

    let historyDiv =
    document.getElementById(
        "history-list"
    );

    historyDiv.innerHTML = "";

    chatHistory.forEach((item,index)=>{

        historyDiv.innerHTML +=
        `
        <div class="history-item">
            <strong>Q${index+1}</strong>
            <p>${item.question}</p>
        </div>
        `;
    });
}

function clearHistory(){

    localStorage.removeItem(
        "faqHistory"
    );

    chatHistory = [];

    renderHistory();

    document.getElementById(
        "chat-box"
    ).innerHTML = "";
}

function fillQuestion(item){

    document.getElementById(
        "user-input"
    ).value = item.innerText;
}

function searchQuestion(){

    let searchText =
    document.getElementById(
        "search-box"
    ).value;

    document.getElementById(
        "user-input"
    ).value = searchText;

    sendMessage();
}

function handleSearch(event){

    if(event.key === "Enter"){

        let searchText =
        document.getElementById(
            "search-box"
        ).value;

        document.getElementById(
            "user-input"
        ).value = searchText;

        sendMessage();
    }
}