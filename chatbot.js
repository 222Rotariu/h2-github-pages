const chatBox = document.getElementById('chat-box');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

const qa = [
    { q: "salut", a: "Bună! Sunt asistentul virtual. Cu ce te pot ajuta?" },
    { q: "proiecte", a: "Poți vedea proiectele mele pe pagina Overview. Lucrez mult în C++." },
    { q: "facultate", a: "Sunt student la UVT, secția Informatică." },
    { q: "contact", a: "Îmi poți scrie pe pagina de Contact." }
];

function appendMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `msg ${type}-msg`;
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = userInput.value.toLowerCase().trim();
    if (!text) return;

    appendMessage(userInput.value, 'user');
    userInput.value = '';

    setTimeout(() => {
        const found = qa.find(item => text.includes(item.q));
        const reply = found ? found.a : "Nu sunt sigur că am înțeles. Întreabă despre 'proiecte' sau 'facultate'.";
        appendMessage(reply, 'bot');
    }, 500);
});