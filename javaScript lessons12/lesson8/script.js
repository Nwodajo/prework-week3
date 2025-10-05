// lesson8.js — variables & math

// numbers & math operators
let a = 12;
let b = 5;

const add = a + b;
const sub = a - b;
const mul = a * b;
const div = a / b;
const mod = a % b;

console.log("add:", add);
console.log("sub:", sub);
console.log("mul:", mul);
console.log("div:", div);
console.log("mod:", mod);

// updating values
a += 3; // 15
b *= 2; // 10
console.log("a:", a, "b:", b);

// type conversions
const n1 = Number("42");
const n2 = parseInt("7", 10);
const n3 = parseFloat("3.14");
console.log(n1 + n2 + n3);

// Math helpers
console.log("pow:", Math.pow(2, 5));
console.log("sqrt:", Math.sqrt(81));
console.log("floor:", Math.floor(3.9));
console.log("ceil:", Math.ceil(3.1));
console.log("round:", Math.round(3.5));
console.log("random 0-9:", Math.floor(Math.random() * 10));

// mini challenge
function average(nums) {
let sum = 0;
for (let i = 0; i < nums.length; i++) sum += nums[i];
return sum / nums.length;
}
console.log("avg:", average([10, 20, 30, 40]));
