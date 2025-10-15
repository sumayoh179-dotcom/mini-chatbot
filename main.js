const chatBox = document.getElementById("chatBox");

function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();
  if (!message) return;

  addMessage("user", message);
  respondTo(message.toLowerCase());
  input.value = "";
}

function addMessage(sender, text) {
  const div = document.createElement("div");
  div.className = sender;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function respondTo(message) {
  let response = "Hmm... I’m not sure, but that’s interesting!";

  
  if (message.includes("hello") || message.includes("hi"))
    response = "Hello! 👋 How can I help you today?";
  else if (message.includes("how are you"))
    response = "I’m just code, but I’m feeling great — thanks for asking!";
  

  else if (message.includes("somalia"))
    response = "🇸🇴 Somalia is a beautiful country known for its culture, poetry, and coastline.";
  
  
  else if (message.includes("weather"))
    response = "I can’t check real weather yet, but you can look outside ☀️🌧️!";
 
  else if (message.includes("study") || message.includes("learn"))
    response = "📚 Study tip: take short breaks, stay hydrated, and focus on understanding, not memorizing!";
  

  else if (message.includes("your name"))
    response = "My name is MiniBot — your study and coding buddy 🤖.";
  
 
  else if (message.includes("time"))
    response = "⏰ The current time is " + new Date().toLocaleTimeString();
  
  
  else if (message.includes("joke"))
    response = "😂 Why did the computer sneeze? It had a virus!";
  
 
  else if (message.includes("bye"))
    response = "Goodbye! Talk to you later 👋.";

  setTimeout(() => addMessage("bot", response), 500);
}
