javascript
function addInquiry() {
if (!name.value || !email.value || !msg.value) return alert('Complete all fields');


table.innerHTML += `<tr><td>${name.value}</td><td>${email.value}</td><td>${msg.value}</td></tr>`;


name.value = email.value = msg.value = '';
}