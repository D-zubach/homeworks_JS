'use strict';

const userName = prompt("Як тебе звати?");
console.log(`Привіт ${userName}`);

const isStudent = confirm("Чи ти студент IT-академії?");

if (isStudent) {
  alert("Раді вітати в академії!");
}