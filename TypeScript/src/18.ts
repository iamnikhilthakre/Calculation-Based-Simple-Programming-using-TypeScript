export{}
let p:number = 100000; //principal loan amount
let r:number = 0.01; //rate of interest
let n:number = 12; //Number of monthly installments (in months)
let numerator:GLfloat = p*r*((1+r)**n);
let denominator:GLfloat = ((1+r)**n - 1);
let result:GLfloat = numerator / denominator;
console.log(`EMI: ${result}`);