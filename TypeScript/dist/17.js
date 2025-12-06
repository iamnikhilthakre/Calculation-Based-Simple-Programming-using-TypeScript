"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let p = 1000; //principal amount
let r = 5; //rate
let t = 2; //time (in years)
let A = p * (Math.pow((1 + r / 100), t));
let result = A - p;
console.log(`Compound Interest: ${result}`);
