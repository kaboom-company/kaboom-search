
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


// =================================
// KABOOM SEARCH + IMAGE SEARCH
// =================================

var searchMode = "all";
var lastSearchQuery = "";

async function performSearch(query, mode) {

    var searchText = (query || document.getElementById("searchBar").value).trim();
    var activeMode = mode || searchMode;

    if (searchText === "") return;

    searchMode = activeMode;
    lastSearchQuery = searchText;

    addSearchHistory(searchText);

    // SPECIAL PAGE SHORTCUTS - NORMAL SEARCH ONLY

    if (activeMode === "all") {

        var search = searchText.toLowerCase();

        if (search.includes("use tools")) {
            window.open("https://sites.google.com/view/kaboomsearch/use-tools?authuser=0", "_blank");
            return;
        }

        if (search.includes("games")) {
            window.open("https://sites.google.com/view/kaboomsearch/play-games?authuser=0", "_blank");
            return;
        }

        if (search === "ai") {
            showScreen("KaboomAI");
            return;
        }

        if (search.includes("social media")) {
            window.open("https://sites.google.com/view/kaboomsearch/social-media", "_blank");
            return;
        }

        if (
            searchText.startsWith("http://") ||
            searchText.startsWith("https://")
        ) {
            window.open(searchText, "_blank");
            return;
        }
    }

    var resultsList = document.getElementById("resultsList");
    var resultsCount = document.getElementById("resultsCount");

    document.getElementById("resultsSearchBar").value = searchText;

    showScreen("SearchResults");

    resultsList.innerHTML = "<p>Searching...</p>";
    resultsCount.textContent = "Searching...";

    try {

        var response = await fetch(
            "https://kaboom-ai-backend.hashiradnan78910.workers.dev/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    action: activeMode === "images" ? "images" : "search",
                    query: searchText
                })
            }
        );

        var data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Search request failed.");
        }

        resultsList.innerHTML = "";

        // =================================
        // PIXABAY IMAGE RESULTS
        // =================================

        if (activeMode === "images") {

            if (!data.images || data.images.length === 0) {
                resultsList.innerHTML =
                    "<p>No images found. Try another search.</p>";

                resultsCount.textContent = "No images found";
                return;
            }

            resultsCount.textContent =
                data.total + " images found";

            var imageGrid = document.createElement("div");
            imageGrid.className = "image-results-grid";

            data.images.forEach(function(image) {

                var card = document.createElement("a");

                card.className = "image-result-card";
                card.href = image.pageURL;
                card.target = "_blank";
                card.rel = "noopener noreferrer";
                card.title = image.tags || "View image on Pixabay";

                var picture = document.createElement("img");

                picture.src = image.previewURL;
                picture.alt = image.tags || "Pixabay image";
                picture.loading = "lazy";

                card.appendChild(picture);
                imageGrid.appendChild(card);

            });

            resultsList.appendChild(imageGrid);

            return;
        }

        // =================================
        // NORMAL TAVILY SEARCH RESULTS
        // =================================

        if (!data.results || data.results.length === 0) {

            resultsList.innerHTML =
                "<p>No results found. Try another search.</p>";

            resultsCount.textContent = "No results";
            return;
        }

        resultsCount.textContent =
            data.results.length + " search results";

        data.results.forEach(function(result) {

            var item = document.createElement("div");
            item.className = "search-result";

            var heading = document.createElement("h3");
            var link = document.createElement("a");

            link.textContent = result.title || result.url;
            link.href = result.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            heading.appendChild(link);

            var description = document.createElement("p");
            description.textContent = result.content || "";

            item.appendChild(heading);
            item.appendChild(description);

            resultsList.appendChild(item);

        });

    } catch (error) {

        resultsList.innerHTML =
            "<p>Sorry! Something went wrong while searching.</p>";

        resultsCount.textContent = "Search failed";

        console.error("Kaboom Search error:", error);

    }

}

document.getElementById("go").addEventListener("click", function() {
    performSearch(
        document.getElementById("searchBar").value,
        "all"
    );
});
// BACK TO HOMEPAGE

document.getElementById("returnHome").addEventListener("click", function() {

    showScreen("home_page");

});

// SEARCH BAR ENTER KEY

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


// RESULTS PAGE SEARCH BAR

document.getElementById("resultsSearchButton")
    .addEventListener("click", function() {

        performSearch(
            document.getElementById("resultsSearchBar").value,
            searchMode
        );

    });
document.getElementById("resultsSearchBar")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            document.getElementById("resultsSearchButton").click();
        }

    });

// =================================
// SEARCH MODE TOGGLE
// =================================

var searchMode = "all";
var lastSearchQuery = "";
var allTab = document.getElementById("allTab");
var imagesTab = document.getElementById("imagesTab");
function changeSearchMode(mode) {
    searchMode = mode;

    allTab.classList.toggle("active", mode === "all");
    imagesTab.classList.toggle("active", mode === "images");

    if (lastSearchQuery) {
        performSearch(lastSearchQuery, mode);
    }
}

allTab.addEventListener("click", function() {
    changeSearchMode("all");
});

imagesTab.addEventListener("click", function() {
    changeSearchMode("images");
});
