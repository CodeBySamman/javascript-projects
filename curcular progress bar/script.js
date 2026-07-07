let number = document.getElementById("number");
let number2 = document.getElementById("number2");
let number3 = document.getElementById("number3");
let count = 0;

let counter = setInterval(() => {
  if (count >= 65) {
    clearInterval(counter);
  } else {
    count++;
    number.innerHTML = count + "%";
    number2.innerHTML = count + "%";
    number3.innerHTML = count + "%";
  }
}, 10);
   
   