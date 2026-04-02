// a soni musbat, rostlikdaa tekshirildi

let a = 3;
console.log(a > 0);

//========================================================

//a soni toq son, rostlikda tekshirildi

console.log(a % 2);

//========================================================

//'A > 2 va B <= 3' tekshirildi

let b = 3;
console.log(a > 2 && b <= 3);

//========================================================

//A <= B <= C tekshirildi

let c = 5;
console.log(a <= b && b <= c);

//========================================================

//A va B sonlarining har ikkalasi ham yoki toq son yoki juft sonligi tekshirildi

console.log(a % 2 === b % 2);

//========================================================

// A, B, C sonlarning hech bo'lmaganda bittasi musbatligi tekshirildi

console.log(a > 0 || b > 0 || c > 0);

//========================================================

//3xonali sonlar ham tekshirildi

let num1 = 123;
let yuzlar = Math.floor(num1 % 100);
let onlar = Math.floor((num1 / 10) % 10);
let birlar = num1 % 10;
console.log(yuzlar !== onlar && yuzlar !== birlar && onlar !== birlar);

//========================================================

//Berilgan uchta butun sonlarning hech bo'lmaganda 2 tasi bir biriga tengligi ham tekshirildi

console.log(a === b || a === c || b === c);

//========================================================

//Farzin bir yurishda bir maydondan ikkinchisiga o'ta olishi tekshirildi

let x1 = 1,
  y1 = 1;
let x2 = 3,
  y2 = 3;

let ruxKabi = x1 === x2 || y1 === y2; // To'g'riga yurish
let filKabi = Math.abs(x1 - x2) === Math.abs(y1 - y2); // Diagonal yurish

console.log(ruxKabi || filKabi); // Farzin yurishi
