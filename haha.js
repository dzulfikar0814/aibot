   // script.js
   function startChat() {
       const userName = document.getElementById('userName').value;
       if (userName) {
           document.getElementById('nameInput').style.display = 'none';
           document.getElementById('chatArea').style.display = 'block';
           addMessage(`Hello ${userName}, how can I help you today?`, 'AI');
       }
   }

   function sendMessage() {
       const userMessage = document.getElementById('userMessage').value;
       if (userMessage) {
           addMessage(userMessage, 'User');
           document.getElementById('userMessage').value = '';
           setTimeout(() => {
               addMessage(`You said: ${userMessage}`, 'AI');
           }, 1000);
       }
   }

   function addMessage(message, sender) {
       const chatBox = document.getElementById('chatBox');
       const messageDiv = document.createElement('div');
       messageDiv.className = sender === 'User' ? 'user-message' : 'ai-message';
       messageDiv.textContent = message;
       chatBox.appendChild(messageDiv);
       chatBox.scrollTop = chatBox.scrollHeight; // Scroll to the bottom
   }
   