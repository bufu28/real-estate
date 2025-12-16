javascript
function calc() {
if (!agent.value || !sale.value || !rate.value) return alert('Complete all fields');


const com = sale.value * (rate.value / 100);
commTable.innerHTML += `<tr><td>${agent.value}</td><td>₱${sale.value}</td><td>${rate.value}%</td><td>₱${com}</td></tr>`;


agent.value = sale.value = rate.value = '';
}