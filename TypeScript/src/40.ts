export{}
export{}
let price:number = 35000;
let rate:number = 12; //rate of discountin percentage
let discount:number = (price * rate) / 100;
let amount:number = price - discount;
console.log(`Net price after deducting discount of ${discount}: ₹${amount}`);

