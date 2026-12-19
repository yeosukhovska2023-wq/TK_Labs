let n = Number(prompt("Введіть число:"));

if (n > 0 && Number.isInteger(n)) {
  for (let i = 1; i <= n; i++) {
    let row = " ".repeat(n - i);
    for (let j = 1; j <= i; j++) row += j;
    for (let j = i - 1; j >= 1; j--) row += j;
    console.log(row);
  }

  for (let i = n - 1; i >= 1; i--) {
    let row = " ".repeat(n - i);
    for (let j = 1; j <= i; j++) row += j;
    for (let j = i - 1; j >= 1; j--) row += j;
    console.log(row);
  }
} else {
  alert("Введіть ціле додатне число.");
}
let n1 = Number(prompt("Введіть n:"));
let sum = 0;
let row = "";
for (let i = 1; i <= n; i++) {
  sum += 1 / i;
  row += i === 1 ? "1" : " + 1/" + i;
}
console.log("Ряд: " + row);
console.log("Сума S = " + sum);

let secret = Math.floor(Math.random() * 20) + 1;
let guess = 0;
while (guess !== secret) {
  guess = Number(prompt("Вгадайте число від 1 до 20:"));
  if (guess < secret) {
    alert("Більше");
  } else if (guess > secret) {
    alert("Менше");
  } else {
    alert("Вітаю! Ви вгадали число " + secret);
  }
}