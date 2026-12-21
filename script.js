
// =================================
// KABOOM SEARCH - JAVASCRIPT
// =================================


// PAGE NAVIGATION

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(function(screen) {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

}


// NAVIGATION BUTTONS

document.querySelectorAll("[data-page]").forEach(function(button) {

    button.addEventListener("click", function() {
        showScreen(button.dataset.page);
    });

});


// HOME BUTTONS

document.querySelectorAll(".home-button").forEach(function(button) {

    button.addEventListener("click", function() {
        showScreen("home_page");
    });

});

// THEME SWITCH
function changeBackground() {
    if (document.body.style.backgroundColor === "rgb(32, 32, 32)") {
        document.body.style.backgroundColor = "#F6F6F5";
    } else {
        document.body.style.backgroundColor = "#202020";
    }
}

// THEME SWITCH

let theme = "light";

function changeBackground() {

    if (theme === "light") {
        theme = "dark";
    } else {
        theme = "light";
    }

    document.body.dataset.theme = theme;

    changeImage();
}

function changeImage() {

    let image = document.getElementById("Themeswitch");

    if (theme === "dark") {
        image.src = "Dark mode icon.png";
    } else {
        image.src = "Light Mode icon.png";
    }

}

// =================================
// TEMPORARY SEARCH HISTORY
// =================================

var recentSearches = [];

var searchHistoryList = document.getElementById("searchHistory");
var clearHistoryButton = document.getElementById("clearSearchHistory");

function renderSearchHistory() {

    searchHistoryList.innerHTML = "";

    if (recentSearches.length === 0) {
        searchHistoryList.innerHTML =
            '<p class="empty-history">Your recent searches will appear here.</p>';
        return;
    }

    recentSearches.forEach(function(search) {

        var button = document.createElement("button");

        button.className = "search-history-item";
        button.textContent = search;

        button.addEventListener("click", function() {
            document.getElementById("searchBar").value = search;
            performSearch();
        });

        searchHistoryList.appendChild(button);

    });

}

function addSearchHistory(search) {

    recentSearches = recentSearches.filter(function(item) {
        return item !== search;
    });

    recentSearches.unshift(search);

    // Keep only the latest 10 searches
    recentSearches = recentSearches.slice(0, 10);

    renderSearchHistory();

}


// CLEAR SEARCH HISTORY

clearHistoryButton.addEventListener("click", function() {

    recentSearches = [];

    renderSearchHistory();

});

// SEARCH BAR

function performSearch() {

    var searchText = document.getElementById("searchBar").value.trim();
    var search = searchText.toLowerCase();

    if (search === "") return;
    addSearchHistory(searchText);
    if (search.includes("use tools")) {
        window.open("https://sites.google.com/view/kaboomsearch/use-tools?authuser=0", "_blank");
    }

    else if (search.includes("games")) {
        window.open("https://sites.google.com/view/kaboomsearch/play-games?authuser=0", "_blank");
    }

    else if (search === ("ai")) {
        showScreen("KaboomAI");
    }

    else if (search.includes("social media")) {
        window.open("https://sites.google.com/view/kaboomsearch/social-media", "_blank");
    }

    else {
        var url = searchText;

        if (!url.startsWith("http://") &&
            !url.startsWith("https://")) {
            url = "https://www.google.com/search?q=" + encodeURIComponent(searchText);
        }

        window.open(url, "_blank");
    }

}

document.getElementById("go").addEventListener("click", performSearch);

document.getElementById("searchBar").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        performSearch();
    }

});



// =================================
// KABOOM A.I. CHAT
// =================================

var chatMessages = document.getElementById("chatMessages");
var aiInput = document.getElementById("aiInput");
var aiRun = document.getElementById("aiRun");
var chatHistory = document.getElementById("chatHistory");
var newChatButton = document.getElementById("newChat");

var conversations = [];
var currentChat = null;


// CREATE A NEW CHAT

function newChat() {

    currentChat = {
        title: "New Chat",
        messages: []
    };

    conversations.unshift(currentChat);

    renderHistory();
    renderMessages();

}


// DISPLAY CHAT HISTORY

function renderHistory() {

    chatHistory.innerHTML = "";

    conversations.forEach(function(chat) {

        var button = document.createElement("button");

        button.className = "history-item";
        button.textContent = chat.title;

        button.addEventListener("click", function() {
            currentChat = chat;
            renderMessages();
        });

        chatHistory.appendChild(button);

    });

}


// DISPLAY MESSAGES

function renderMessages() {

    chatMessages.innerHTML = "";

    currentChat.messages.forEach(function(message) {
        addMessageToScreen(message.text, message.sender);
    });

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// ADD MESSAGE TO SCREEN

function addMessageToScreen(text, sender) {

    var message = document.createElement("div");

    message.classList.add("chat-message");

    if (sender === "user") {

        message.classList.add("user-message");
        message.textContent = text;

    } else {

        message.classList.add("ai-message");

        var name = document.createElement("strong");
        name.textContent = "Kaboom A.I.";

        var paragraph = document.createElement("p");
        paragraph.textContent = text;

        message.appendChild(name);
        message.appendChild(paragraph);

    }

    chatMessages.appendChild(message);

}


// SAVE MESSAGE

function saveMessage(text, sender) {

    currentChat.messages.push({
        text: text,
        sender: sender
    });

    addMessageToScreen(text, sender);

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// DEMO AI ANSWERS

function getAIResponse(question) {

    var q = question.toLowerCase();

    if (q.includes("hello") || q.includes("hi")) {
        return "Hello! Welcome to Kaboom A.I.! What can I help you with?";
    }

    if (q.includes("your name")) {
        return "I'm Kaboom A.I., your personal assistant!";
    }

    if (q.includes("minecraft")) {
        return "Minecraft is a sandbox game where you can explore, build and create amazing worlds!";
    }

    if (q.includes("science")) {
        return "Science is the study of the natural world. It includes biology, chemistry and physics!";
    }

    if (q.includes("football")) {
        return "Football is a team sport where players work together to score goals!";
    }

    return "Thanks for asking! I'm currently running in demo mode. A real AI connection is still coming in the future.";

}


// SEND MESSAGE

async function sendMessage() {

    var question = aiInput.value.trim();

    if (question === "" || aiRun.disabled) return;

    if (!currentChat) {
        newChat();
    }

    if (currentChat.messages.length === 0) {
        currentChat.title = question.length > 25
            ? question.substring(0, 25) + "..."
            : question;
    }

    saveMessage(question, "user");

    aiInput.value = "";
    aiRun.disabled = true;
    aiRun.textContent = "Thinking...";

    renderHistory();

    var typing = document.createElement("div");
    typing.className = "chat-message ai-message";
    typing.textContent = "Kaboom A.I. is thinking...";

    chatMessages.appendChild(typing);

    try {

        var response = await fetch(
            "https://kaboom-ai-backend.hashiradnan78910.workers.dev/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: question,
                    history: currentChat.messages
                        .slice(-9, -1)
                        .map(function(message) {
                            return {
                                role: message.sender === "ai"
                                    ? "assistant"
                                    : "user",
                                content: message.text
                            };
                        })
                })
            }
        );

        var data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed.");
        }

        typing.remove();

       console.log("AI REPLY:", data.rreply);
saveMessage(data.rreply, "ai");

    } catch (error) {

        typing.remove();

        saveMessage(
            "Sorry! Kaboom A.I. couldn't connect. Please try again.",
            "ai"
        );

        console.error(error);

    }

    aiRun.disabled = false;
    aiRun.textContent = "Send";

    renderHistory();

}


// BUTTONS

aiRun.addEventListener("click", sendMessage);

aiInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

newChatButton.addEventListener("click", newChat);


// START FIRST CHAT

newChat();
