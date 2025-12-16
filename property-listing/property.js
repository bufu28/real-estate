javascript
function addProperty() {
const t = title.value;
const l = location.value;
const p = price.value;


if (!t || !l || !p) return alert('Complete all fields');


list.innerHTML += `<div class='card'><h3>${t}</h3><p>${l}</p><strong>₱${p}</strong></div>`;


title.value = location.value = price.value = '';
}