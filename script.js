const myBtn = document.getElementById("Rollbtn");
const mylabel1 = document.getElementById("label1");
const mylabel2 = document.getElementById("label2");
const mylabel3 = document.getElementById("label3");

const max = 100;
const min = 1;

let myNum1;
let myNum2;
let myNum3;

myBtn.onclick = () => {
  myNum1 = Math.floor(Math.random() * max - min) + min;
  myNum2 = Math.floor(Math.random() * max - min) + min;
  myNum3 = Math.floor(Math.random() * max - min) + min;
  label1.textContent = myNum1;
  label2.textContent = myNum2;
  label3.textContent = myNum3;
};
