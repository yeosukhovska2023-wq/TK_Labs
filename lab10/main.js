let n = Number(prompt("Enter a number: "));
if (n > 0 && Number.isInteger(n)) {
    let romb = "";}
else {
    alert("Please enter a positive integer.");
}
for (let i = 1; i <= n; i++) {
    let row = "\u00A0".repeat(n-i);
    for (let j = 1; j <= i; j++) {
        row += j;
    }
    for (let j = i-1; j >= 1; j--) {
        row += j;
    }
    console.log(row);
}
for (let i = n-1; i >= 1; i--) {
    let row = "\u00A0".repeat(n-i);
    for (let j = 1; j <= i; j++) {
        row += j;
    }
    for (let j = i-1; j >= 1; j--) {
        row += j;
    }
    console.log(row);
}

let n2 = Number(prompt("Enter a number 2: "));
let sum = 0;
let a = "";
if (n2 > 0 && Number.isInteger(n2)) {
    for (let i = 1; i <= n2; i++) {
        sum += i;
    }
    a = "Sum of numbers from 1 to " + n2 + " is: " + sum;
    alert(a);
} else {
    alert("Please enter a positive integer.");
}