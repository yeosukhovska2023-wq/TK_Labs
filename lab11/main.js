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

const n1 = Number(prompt("Введіть ціле число:"));
function harmonicSeries(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  return 1 / n + harmonicSeries(n - 1);
}
console.log(harmonicSeries(n1));

const multiplier = Number(prompt("Введіть множник:"));
const value = Number(prompt("Введіть число:"));
const createMultiplier = (multiplier) => (number) => number * multiplier;
const multiplyBy = createMultiplier(multiplier);
console.log(multiplyBy(value));

function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}
const numbers = new Set([1, 2, 3, 4]);
processSet(numbers, value => console.log(value * 2));