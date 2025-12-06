"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let p = 100000; //principal loan amount
let r = 0.01; //rate of interest
let n = 12; //Number of monthly installments (in months)
let numerator = p * r * (Math.pow((1 + r), n));
let denominator = (Math.pow((1 + r), n) - 1);
let result = numerator / denominator;
console.log(`EMI: ${result}`);
