const notebookPrice = 35.5;
const quantity = 4;
const deliveryCost = 50;
const paidAmount = 200;

const notebooksCost = notebookPrice * quantity;
const totalCost = notebooksCost + deliveryCost;
const change = paidAmount - totalCost;

console.log(`Вартість усіх зошитів: ${notebooksCost} грн`); // 142 грн
console.log(`Загальна вартість із доставкою: ${totalCost} грн`); // 192 грн
console.log(`Решта: ${change} грн`); // 8 грн


const userName = "Іван";
const city = "Дніпро";
const hobby = "програмування";

const message = `Мене звати ${userName}. Я живу в місті ${city}. Моє улюблене заняття — ${hobby}.`;

console.log(message);