export{}
let p:number = 1000; //principal amount
let r:number = 5; //rate
let t:number = 2; //time (in years)
let A:number = p * ((1 +r/100)**t);
let result:number = A  - p;
console.log(`Compound Interest: ${result}`);