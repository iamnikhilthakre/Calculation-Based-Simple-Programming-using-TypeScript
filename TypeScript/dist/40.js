"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let price = 35000;
let rate = 12; //rate of discountin percentage
let discount = (price * rate) / 100;
let amount = price - discount;
console.log(`Net price after deducting discount of ${discount}: ₹${amount}`);
