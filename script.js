const chatWindow = document.getElementById('chatWindow');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const authModal = document.getElementById('authModal');
const chatContainer = document.getElementById('chatContainer');

// Replace with your actual Gemini API key
const API_KEY = 'AIzaSyAPPJyIwp-ItPdQjBViOXYP3R6AQJGhUbs';

// Check if user is logged in
function checkAuth() {
    const user = localStorage.getItem('currentUser') || localStorage.getItem('user');
    if (user) {
        const userData = JSON.parse(user);
        document.getElementById('userName').textContent = userData.name || userData.email;
        authModal.style.display = 'none';
        chatContainer.style.display = 'flex';
    } else {
        authModal.style.display = 'flex';
        chatContainer.style.display = 'none';
    }
}

// Form switching animations
function switchToSignup() {
    document.getElementById('formContainer').classList.add('flip');
}

function switchToLogin() {
    document.getElementById('formContainer').classList.remove('flip');
}

// Google Sign-In handler
function handleCredentialResponse(response) {
    const user = parseJwt(response.credential);
    localStorage.setItem('user', JSON.stringify(user));
    checkAuth();
}

function parseJwt(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(c =>
        '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
    ).join(''));
    return JSON.parse(jsonPayload);
}

// Handle login form
document.getElementById('loginFormElement').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        checkAuth();
    } else {
        alert('Invalid email or password');
    }
});

// Handle signup form
document.getElementById('signupFormElement').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        alert('Email already exists');
        return;
    }
    
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify({ name, email }));
    
    alert('Account created successfully!');
    checkAuth();
});

// Initialize auth check
checkAuth();

function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = content;
    
    messageDiv.appendChild(messageContent);
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

async function sendMessage() {
    const message = messageInput.value.trim();
    
    if (!message) return;
    
    addMessage(message, true);
    messageInput.value = '';
    sendButton.disabled = true;
    sendButton.textContent = 'Sending...';
    
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: message
                    }]
                }]
            })
        });
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        const botReply = data.candidates[0].content.parts[0].text;
        addMessage(botReply);
        
    } catch (error) {
        console.error('Error:', error);
        if (error.message.includes('401')) {
            alert('Invalid API key. Please check your Gemini API key.');
        } else if (error.message.includes('403')) {
            alert('API access forbidden. Please check your API key permissions.');
        } else if (error.message.includes('429')) {
            alert('Rate limit exceeded. Please try again later.');
        } else {
            alert('Failed to send message. Please check your internet connection and try again.');
        }
    } finally {
        sendButton.disabled = false;
        sendButton.textContent = 'Send';
    }
}

sendButton.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

messageInput.addEventListener('input', () => {
    sendButton.disabled = !messageInput.value.trim();
});

// Initialize send button state
sendButton.disabled = true;

// Handle logout
document.getElementById('logoutBtn').addEventListener('click', function() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('user');
    checkAuth();
});