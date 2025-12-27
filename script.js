let chatbotMsgList = {
    "hi": "Hello!",
    "hey": "Hey there!",
    "good morning": "Good Morning! How can I assist you?",
    "good evening": "Good Evening! How's your day going?",
    "how are you?": "I'm just a bot, but I'm here to help!",
    "thank you": "You're welcome!",
    "default": "I'm not sure how to respond to that. Can you ask something else?"
};

let chatContainerEl = document.getElementById("chatContainer");
let userInputEl = document.getElementById("userInput");
let sendMsgBtnEl = document.getElementById("sendMsgBtn");

sendMsgBtnEl.onclick = function() {
    let userMessage = userInputEl.value.trim().toLowerCase(); // Convert input to lowercase

    if (userMessage === "") {
        return; // Prevent sending empty messages
    }

    // Display user's message
    let userMsgContainer = document.createElement("div");
    userMsgContainer.className = "msg-to-chatbot-container";

    let userMsg = document.createElement("p");
    userMsg.className = "msg-to-chatbot";
    userMsg.textContent = userInputEl.value;

    userMsgContainer.appendChild(userMsg);
    chatContainerEl.appendChild(userMsgContainer);

    // Clear input field
    userInputEl.value = "";

    // Get chatbot's response based on user input
    let botReply = chatbotMsgList[userMessage] || chatbotMsgList["default"];

    // Display chatbot's message
    let botMsgContainer = document.createElement("div");
    botMsgContainer.className = "msg-from-chatbot-container";

    let botMsg = document.createElement("p");
    botMsg.className = "msg-from-chatbot";
    botMsg.textContent = botReply;

    botMsgContainer.appendChild(botMsg);
    chatContainerEl.appendChild(botMsgContainer);

    // Scroll to the bottom of the chat container after each message
    chatContainerEl.scrollTop = chatContainerEl.scrollHeight;
};