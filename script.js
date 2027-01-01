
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

var homeMode = "all";
var resultsMode = "all";
var lastSearchQuery = "";

async function performSearch(query, mode) {

    var searchText = (query || document.getElementById("searchBar").value).trim();
var activeMode = mode || homeMode;
    if (searchText === "") return;
searchMode = activeMode;
lastSearchQuery = searchText;

    addSearchHistory(searchText);

    // SPECIAL PAGE SHORTCUTS - NORMAL SEARCH ONLY

if (activeMode === "direct") {
    // TOP GLOBAL GOOGLE SEARCH SHORTCUTS
    var websiteShortcuts = {

        // Search ranking: website names
        "chatgpt": "https://chatgpt.com/",
        "chat gpt": "https://chatgpt.com/",
        "gpt": "https://chatgpt.com/",
        "whatsapp web": "https://web.whatsapp.com/",
        "wa web": "https://web.whatsapp.com/",
        "youtube": "https://www.youtube.com/",
        "yt": "https://www.youtube.com/",
        "amazon": "https://www.amazon.com/",
        "canva": "https://www.canva.com/",
        "facebook": "https://www.facebook.com/",
        "fb": "https://www.facebook.com/",
        "gmail": "https://mail.google.com/",
        "instagram": "https://www.instagram.com/",
        "ig": "https://www.instagram.com/",
        "google": "https://www.google.com/",
        "gemini": "https://gemini.google.com/",
        "gemini ai": "https://gemini.google.com/",
        "whatsapp": "https://www.whatsapp.com/",
        "roblox": "https://www.roblox.com/",
        "tiktok": "https://www.tiktok.com/",
        "google translate": "https://translate.google.com/",
        "pinterest": "https://www.pinterest.com/",
        "wordle": "https://www.nytimes.com/games/wordle/index.html",
        "google maps": "https://maps.google.com/",
        "maps": "https://maps.google.com/",
        "netflix": "https://www.netflix.com/",
        "outlook": "https://outlook.live.com/",
        "yahoo": "https://www.yahoo.com/",
        "yahoo mail": "https://mail.yahoo.com/",
        "linkedin": "https://www.linkedin.com/",
        "spotify": "https://open.spotify.com/",
        "discord": "https://discord.com/",
        "twitter": "https://x.com/",
        "x": "https://x.com/",
        "hotmail": "https://outlook.live.com/",
        "shein": "https://www.shein.com/",
        "walmart": "https://www.walmart.com/",
        "bbc news": "https://www.bbc.co.uk/news",
        "ebay": "https://www.ebay.com/",
        "ikea": "https://www.ikea.com/",
        "temu": "https://www.temu.com/",
        "flipkart": "https://www.flipkart.com/",
        "google docs": "https://docs.google.com/",
        "openai": "https://openai.com/",
        "amazon prime": "https://www.primevideo.com/",
        "yandex": "https://yandex.com/",
        "google flights": "https://www.google.com/travel/flights",
        "speedtest": "https://www.speedtest.net/",
        "speed test": "https://www.speedtest.net/",
        "poki": "https://poki.com/",
        "kahoot": "https://kahoot.com/",
        "premier league": "https://www.premierleague.com/",
        "nfl": "https://www.nfl.com/",
        "nba": "https://www.nba.com/",
        "real madrid": "https://www.realmadrid.com/",
        "ipl": "https://www.iplt20.com/"
    };
// Direct Links didn't find a shortcut.
// Fall back to normal web search.
if (activeMode === "direct") {
    activeMode = "all";
}

resultsMode = activeMode;

updateResultsButtons(resultsMode);
    // NORMALISE SEARCH AND CHECK FOR EXACT MATCH
    var shortcutQuery = searchText.toLowerCase().trim()
        .replace(/\s+/g, " ");

    if (websiteShortcuts[shortcutQuery]) {
        window.open(websiteShortcuts[shortcutQuery], "_blank");
        return;
    }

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
  action:
    activeMode === "images" ? "images" :
    activeMode === "clips" ? "videos" :
    activeMode === "sounds" ? "sounds" :
    activeMode === "shopping" ? "shopping" :
    activeMode === "news" ? "news" :
    "search",

    query: searchText
})
            }
        );

        var data = await response.json();
console.log(
    "KABOOM BACKEND RESPONSE:",
    JSON.stringify(data, null, 2)
);       if (!response.ok) {
    console.error("Backend response:", data);

    throw new Error(
        (data.error || "Search request failed.") +
        " (HTTP " + response.status + ")"
    );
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
// PIXABAY VIDEO RESULTS
// =================================

if (activeMode === "clips") {

    if (!data.videos || data.videos.length === 0) {
        resultsList.innerHTML = "<p>No videos found. Try another search.</p>";
        resultsCount.textContent = "No videos found";
        return;
    }

    resultsCount.textContent = data.total + " videos found";

    var videoGrid = document.createElement("div");
    videoGrid.className = "video-results-grid";

    data.videos.forEach(function(video) {

        var card = document.createElement("div");
        card.className = "video-result-card";

        var player = document.createElement("video");
        player.src = video.videoURL;
        player.poster = video.thumbnailURL;
        player.controls = true;
        player.preload = "none";
        player.playsInline = true;

        var title = document.createElement("p");
        title.textContent = video.tags || "Pixabay video";

        var source = document.createElement("a");
        source.href = video.pageURL;
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        source.textContent = "View on Pixabay";

        card.appendChild(player);
        card.appendChild(title);
        card.appendChild(source);

        videoGrid.appendChild(card);

    });

    resultsList.appendChild(videoGrid);

    return;
}
        
        // =================================
        // FREESOUND AUDIO RESULTS
        // =================================

        if (activeMode === "sounds") {

            if (!data.sounds || data.sounds.length === 0) {
                resultsList.innerHTML =
                    "<p>No sounds found. Try another search.</p>";

                resultsCount.textContent = "No sounds found";
                return;
            }

            resultsCount.textContent =
                data.total + " sounds found";

            var soundGrid = document.createElement("div");
            soundGrid.className = "sound-results-grid";

            data.sounds.forEach(function(sound) {

                var card = document.createElement("div");
                card.className = "sound-result-card";

                // SOUND TITLE
                var heading = document.createElement("h3");
                heading.textContent = sound.title || "Untitled sound";

                // CREATOR
                var creator = document.createElement("p");
                creator.className = "sound-creator";
                creator.textContent =
                    "By " + (sound.creator || "Unknown creator");

                // DURATION
                var duration = document.createElement("p");
                duration.className = "sound-duration";

                var seconds = Number(sound.duration);

                duration.textContent =
                    Number.isFinite(seconds)
                        ? Math.floor(seconds / 60) + "m " +
                          Math.round(seconds % 60) + "s"
                        : "Duration unavailable";

                // AUDIO PLAYER
                var player = document.createElement("audio");
                player.controls = true;
                player.preload = "none";

                if (sound.audioURL) {
                    player.src = sound.audioURL;
                }

                // LICENCE
                var license = document.createElement("p");
                license.className = "sound-license";
                license.textContent =
                    "Licence: " + (sound.license || "See original page");

                // ORIGINAL SOUND PAGE
                var source = document.createElement("a");
                source.href = "https://freesound.org/s/" + sound.id + "/";
                source.target = "_blank";
                source.rel = "noopener noreferrer";
                source.textContent = "View on Freesound";

                // DESCRIPTION
                var description = document.createElement("p");
                description.className = "sound-description";
                description.textContent = sound.description || "";

                // ADD EVERYTHING TO CARD
                card.appendChild(heading);
                card.appendChild(creator);
                card.appendChild(duration);
                card.appendChild(player);
                card.appendChild(license);
                card.appendChild(description);
                card.appendChild(source);

                soundGrid.appendChild(card);

            });

            resultsList.appendChild(soundGrid);

            return;
        }

        // =================================
        // KABOOM SHOPPING RESULTS
        // =================================

        if (activeMode === "shopping") {

           var shoppingData = data.shopping || {};

var products =
    shoppingData.data?.products || [];

            if (!Array.isArray(products) || products.length === 0) {
                resultsList.innerHTML =
                    "<p>No products found. Try another search.</p>";

                resultsCount.textContent = "No products found";
console.log(
    "SHOPPING DATA:",
    JSON.stringify(shoppingData, null, 2)
);                return;
            }

            resultsCount.textContent =
                products.length + " products found";

            var shoppingGrid = document.createElement("div");
            shoppingGrid.className = "shopping-results-grid";

            products.forEach(function(product) {

                var card = document.createElement("div");
                card.className = "shopping-result-card";

                // PRODUCT IMAGE
                var photos = product.product_photos || product.images || [];
                var imageURL = Array.isArray(photos) ? photos[0] : "";

                if (imageURL) {
                    var image = document.createElement("img");
                    image.className = "shopping-product-image";
                    image.src = imageURL;
                    image.alt = product.product_title || "Product";
                    image.loading = "lazy";
                    card.appendChild(image);
                }

                // PRODUCT TITLE
                var heading = document.createElement("h3");
                heading.textContent =
                    product.product_title ||
                    product.title ||
                    "Untitled product";

                card.appendChild(heading);

                // PRODUCT RATING
                if (product.product_rating) {
                    var rating = document.createElement("p");
                    rating.textContent =
                        "★ " + product.product_rating +
                        (product.product_num_reviews
                            ? " (" + product.product_num_reviews + " reviews)"
                            : "");

                    card.appendChild(rating);
                }

               // PRODUCT PRICE

if (product.price) {
    var price = document.createElement("p");
    price.className = "shopping-price";
    price.textContent = product.price;

    card.appendChild(price);
}

// ORIGINAL PRICE

if (product.original_price) {
    var originalPrice = document.createElement("p");
    originalPrice.textContent =
        "Usually " + product.original_price;

    card.appendChild(originalPrice);
}
// STORE NAME

if (product.store_name) {
    var store = document.createElement("p");
    store.textContent = "Sold by " + product.store_name;

    card.appendChild(store);
}

// SHIPPING

if (product.shipping) {
    var shipping = document.createElement("p");
    shipping.textContent = product.shipping;

    card.appendChild(shipping);
}
                
                // DESCRIPTION
                if (product.product_description) {
                    var description = document.createElement("p");
                    description.textContent =
                        product.product_description;

                    card.appendChild(description);
                }

                // MERCHANT OFFERS
                var offers = Array.isArray(product.offers)
                    ? product.offers
                    : [];

                offers.slice(0, 3).forEach(function(offer) {

                    var offerBox = document.createElement("div");
                    offerBox.className = "shopping-offer";

                    var store = document.createElement("p");
                    store.textContent =
                        offer.store_name || "Store";

                    var offerPrice = document.createElement("p");
                    offerPrice.className = "shopping-price";
                    offerPrice.textContent =
                        offer.price || "Price unavailable";

                    offerBox.appendChild(store);
                    offerBox.appendChild(offerPrice);

                    if (offer.offer_page_url) {
                        var storeLink = document.createElement("a");
                        storeLink.href = offer.offer_page_url;
                        storeLink.target = "_blank";
                        storeLink.rel = "noopener noreferrer";
                        storeLink.textContent = "View offer";

                        offerBox.appendChild(storeLink);
                    }

                    card.appendChild(offerBox);

                });

                // PRODUCT PAGE
                if (product.product_page_url) {
                    var productLink = document.createElement("a");
                    productLink.href = product.product_page_url;
                    productLink.target = "_blank";
                    productLink.rel = "noopener noreferrer";
                    productLink.textContent = "View product";

                    card.appendChild(productLink);
                }

                shoppingGrid.appendChild(card);

            });

            resultsList.appendChild(shoppingGrid);

            return;
        }

// =================================
// TAVILY NEWS RESULTS
// =================================

if (activeMode === "news") {

    if (!data.results || data.results.length === 0) {
        resultsList.innerHTML = "<p>No news articles found.</p>";
        resultsCount.textContent = "No news found";
        return;
    }

    resultsCount.textContent = data.results.length + " news articles";

    data.results.forEach(function(article) {

        var item = document.createElement("div");
        item.className = "search-result";

        var heading = document.createElement("h3");
        var link = document.createElement("a");

        link.textContent = article.title || article.url;
        link.href = article.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        heading.appendChild(link);

        var description = document.createElement("p");
        description.textContent = article.content || "";

        item.appendChild(heading);
        item.appendChild(description);

        resultsList.appendChild(item);

    });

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
        "<p>Search error: " + error.message + "</p>";

    resultsCount.textContent = "Search failed";

    console.error("Kaboom Search error:", error);

}
}
document.getElementById("go").addEventListener("click", function() {
    performSearch(
        document.getElementById("searchBar").value,
        homeMode
    );
});
// SEARCH BAR ENTER KEY

document.getElementById("searchBar").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
      performSearch(
    document.getElementById("searchBar").value,
    homeMode
);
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
            resultsMode
        );

    });
document.getElementById("resultsSearchBar")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            document.getElementById("resultsSearchButton").click();
        }

    });


// =================================
// SEPARATE SEARCH MODE TOGGLES
// =================================

var allTab = document.getElementById("allTab");
var imagesTab = document.getElementById("imagesTab");
var clipsTab = document.getElementById("clipsTab");
var soundsTab = document.getElementById("soundsTab");
var shoppingTab = document.getElementById("shoppingTab");
var newsTab = document.getElementById("newsTab");

var homeAllTab = document.getElementById("homeAllTab");
var homeDirectTab = document.getElementById("homeDirectTab");


// UPDATE HOMEPAGE BUTTONS

function updateHomeButtons() {

    if (homeAllTab) {
        homeAllTab.classList.toggle("active", homeMode === "all");
    }

    if (homeDirectTab) {
        homeDirectTab.classList.toggle("active", homeMode === "direct");
    }

}


// UPDATE RESULTS BUTTONS

function updateResultsButtons(mode) {

    var tabs = {
        all: allTab,
        images: imagesTab,
        clips: clipsTab,
        sounds: soundsTab,
        shopping: shoppingTab,
        news: newsTab
    };

    Object.keys(tabs).forEach(function(key) {

        if (tabs[key]) {
            tabs[key].classList.toggle("active", mode === key);
        }

    });

}


// HOMEPAGE TOGGLE

if (homeAllTab) {
    homeAllTab.addEventListener("click", function() {
        homeMode = "all";
        updateHomeButtons();
    });
}

if (homeDirectTab) {
    homeDirectTab.addEventListener("click", function() {
        homeMode = "direct";
        updateHomeButtons();
    });
}


// RESULTS PAGE TAB FUNCTION

function selectResultsTab(mode) {

    resultsMode = mode;

    updateResultsButtons(mode);

    if (lastSearchQuery) {
        performSearch(lastSearchQuery, mode);
    }

}


// RESULTS PAGE BUTTONS

if (allTab) {
    allTab.addEventListener("click", function() {
        selectResultsTab("all");
    });
}

if (imagesTab) {
    imagesTab.addEventListener("click", function() {
        selectResultsTab("images");
    });
}

if (clipsTab) {
    clipsTab.addEventListener("click", function() {
        selectResultsTab("clips");
    });
}

if (soundsTab) {
    soundsTab.addEventListener("click", function() {
        selectResultsTab("sounds");
    });
}

if (shoppingTab) {
    shoppingTab.addEventListener("click", function() {
        selectResultsTab("shopping");
    });
}

if (newsTab) {
    newsTab.addEventListener("click", function() {
        selectResultsTab("news");
    });
}


// INITIAL BUTTON STATES

updateHomeButtons();
updateResultsButtons(resultsMode);


/* =================================
   KABOOM BROWSER ADDRESS SEARCH
================================= */

(function() {

    const params = new URLSearchParams(window.location.search);
    const query = params.get("q");

    if (!query) return;

    const searchBar = document.getElementById("searchBar");

    if (!searchBar) {
        console.error("Kaboom Search: Search bar not found!");
        return;
    }

    console.log("Kaboom Browser search query:", query);

    searchBar.value = query;

    performSearch(query, "all");

})();
