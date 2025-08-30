
(function() {
 
  const chatButton = document.getElementById('chatButton');
  const chatWindow = document.getElementById('chatWindow');
  const chatBody = document.getElementById('chatBody');
  const questionBoxes = document.querySelectorAll('.question-box');

  
  function toggleChat() {
    chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
  }


  function sendQuestion(question, answer) {
    
    const userMessage = document.createElement('div');
    userMessage.className = 'message user-message';
    userMessage.textContent = question;
    chatBody.appendChild(userMessage);

  
    const botMessage = document.createElement('div');
    botMessage.className = 'message bot-message';
    botMessage.textContent = answer;
    chatBody.appendChild(botMessage);

   
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  chatButton.addEventListener('click', toggleChat);

 
 
  questionBoxes.forEach(box => {
    box.addEventListener('click', function() {
      const question = this.getAttribute('data-question');
      const answer = this.getAttribute('data-answer');
      sendQuestion(question, answer);
    });
  });
})();