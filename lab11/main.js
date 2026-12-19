const n = Number(prompt("Введіть ціле число n:"));
function calculateSum(n) {
  if (n < 1) return 0;
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log(calculateSum(n));

const a = Number(prompt("Введіть перше число:"));
const b = Number(prompt("Введіть друге число:"));
const multiply = function (a, b) {
  return a * b;
};
console.log(multiply(a, b));

const c = Number(prompt("Введіть число:"));
const d = Number(prompt("Введіть степінь:"));
const power = (c, d) => c ** d;
console.log(power(c, d));

