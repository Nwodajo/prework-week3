function greet(name) {
return `Hello, ${name}!`;
}
console.log(greet("Nasistu"));

const square = function (n) {
return n * n;
};
console.log("square(6):", square(6));

const max = (a, b) => (a > b ? a : b);
console.log("max:", max(10, 7));

function tip(amount, rate = 0.18) {
return amount * rate;
}
console.log("tip on 50:", tip(50));
console.log("tip on 50 @20%:", tip(50, 0.2));

function toTitleCase(sentence) {
return sentence
.split(" ")
.map((w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w))
.join(" ");
}
console.log(toTitleCase("hello week three functions practice"));

const sumArray = (arr) => arr.reduce((s, n) => s + n, 0);
const avgArray = (arr) => (arr.length ? sumArray(arr) / arr.length : 0);
console.log("sum:", sumArray([2, 4, 6, 8]));
console.log("avg:", avgArray([2, 4, 6, 8]));

function safeDivide(a, b) {
if (b === 0) return "Error: divide by zero";
return a / b;
}
console.log("safeDivide 10/2:", safeDivide(10, 2));
console.log("safeDivide 10/0:", safeDivide(10, 0));

function countVowels(str) {
const vowels = "aeiou";
let count = 0;
for (let i = 0; i < str.length; i++) {
if (vowels.includes(str[i].toLowerCase())) count++;
}
return count;
}
console.log("vowels in 'Techtonica':", countVowels("Techtonica"));






















































































































































































































 
 