javascript
function login() {
const u = username.value;
const p = password.value;


if (u === 'admin' && p === '1234') {
localStorage.setItem('loggedIn', 'true');
window.location.href = 'index.html';
} else {
alert('Invalid credentials');
}
}


function checkAuth() {
if (localStorage.getItem('loggedIn') !== 'true') {
window.location.href = 'login.html';
}
}


function logout() {
localStorage.removeItem('loggedIn');
window.location.href = 'login.html';
}