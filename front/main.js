const messages = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

const ws = new WebSocket(`ws://localhost:8181`);

ws.onopen = () => {
    console.log('Connexion WebSocket ouverte');
};

ws.onmessage = (event) => {

const div = document.createElement('div');
  div.textContent = event.data;
  div.className = 'mb-2 p-2 bg-gray-200 rounded';
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;

};

sendButton.addEventListener('click', () => {
  const message = messageInput.value.trim();
  if (message !== '') {
    ws.send(message);        
    console.log('Message envoyé avec succès')
  }
  else{
    console.error("Il faut remplir le champs afin d'envoyer un message")
  }
});

ws.onerror = (error) => {
    console.error('WebSocket error:', error);
};
ws.onclose = () => {
    console.log('Connexion WebSocket fermée');
};
