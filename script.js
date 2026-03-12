let currentUser = null;
let currentSelectedStatus = "Жив";

function switchView(viewId) {
    document.querySelectorAll('.view-container').forEach(view => {
        view.classList.remove('active');
        setTimeout(() => {
            if (!view.classList.contains('active')) view.style.display = 'none';
        }, 400);
    });

    const target = document.getElementById(viewId);
    if (target) {
        target.style.display = 'flex';
        setTimeout(() => { target.classList.add('active'); }, 20);
    }
}

function toggleStatusMenu() {
    document.getElementById('statusSelect').classList.toggle('open');
}

function selectStatus(val) {
    currentSelectedStatus = val;
    document.getElementById('selectedStatus').innerText = val;
    document.getElementById('statusSelect').classList.remove('open');
}

window.onload = () => {
    const main = document.getElementById('mainMenu');
    main.style.display = 'flex';
    setTimeout(() => main.classList.add('active'), 50);
};

function handleRegister() {
    const user = document.getElementById('regUser').value.trim();
    const nick = document.getElementById('regNick').value.trim();
    const pass = document.getElementById('regPass').value.trim();
    if (!user || !nick || !pass) return;

    const userData = { username: user, nickname: nick, password: pass, about: "Инициализация...", status: "Жив" };
    localStorage.setItem(`user_${user}`, JSON.stringify(userData));
    switchView('loginForm');
}

function handleLogin() {
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value.trim();
    const storedData = localStorage.getItem(`user_${user}`);
    if (!storedData) return;
    
    const userData = JSON.parse(storedData);
    if (userData.password !== pass) return;

    currentUser = userData;
    updateProfileUI();
    switchView('chatView');
}

function updateProfileUI() {
    const dot = document.getElementById('statusDot');
    document.getElementById('profileBtn').innerText = currentUser.nickname;
    document.getElementById('editUser').value = currentUser.username;
    document.getElementById('editNick').value = currentUser.nickname;
    document.getElementById('editAbout').value = currentUser.about;
    
    // Обновляем индикатор в углу
    dot.className = "status-indicator";
    if (currentUser.status === "Жив") dot.classList.add("dot-green");
    if (currentUser.status === "Разлагается") dot.classList.add("dot-orange");
    if (currentUser.status === "Мертв") dot.classList.add("dot-red");

    selectStatus(currentUser.status); 
}

function openSettings() {
    updateProfileUI();
    switchView('settingsView');
}

function saveSettings() {
    currentUser.nickname = document.getElementById('editNick').value.trim();
    currentUser.about = document.getElementById('editAbout').value;
    currentUser.status = currentSelectedStatus;
    
    localStorage.setItem(`user_${currentUser.username}`, JSON.stringify(currentUser));
    updateProfileUI();
    switchView('chatView');
}

function logout() { currentUser = null; switchView('mainMenu'); }

function sendMessage() {
    const input = document.getElementById('userInput');
    const container = document.getElementById('chatMessages');
    if (input.value.trim() !== "" && currentUser) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message';
        let color = "#00ff00";
        if (currentUser.status === "Разлагается") color = "#ffaa00";
        if (currentUser.status === "Мертв") color = "#ff0000";

        msgDiv.innerHTML = `
            <span class="msg-author">${currentUser.nickname}</span>
            <span class="status-badge" style="color:${color}; border-color:${color}">${currentUser.status}</span>: 
            <span class="msg-text">${input.value}</span>
        `;
        container.appendChild(msgDiv);
        input.value = "";
        container.scrollTop = container.scrollHeight;
    }
}

document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const activeView = document.querySelector('.view-container.active');
        if (activeView && activeView.id === 'chatView') sendMessage();
        if (activeView && activeView.id === 'loginForm') handleLogin();
        if (activeView && activeView.id === 'registerForm') handleRegister();
    }
});
