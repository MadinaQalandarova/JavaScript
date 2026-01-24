// console.log("Salom");
// let num=2;
// let str="jfijig";
// const booln=false;

// console.log(typeof booln);

//  let x=14;
//  let y=15;

// if(x==y){
//     console.log("Ikkalasi teng");
// }else if(x>y){
//     console.log("x:", x);
// }else{
//     console.log("y:", y);
// }

// x > y ? console.log("x:", x) :console.log("y:", y);

// x == y ? console.log("Ikkalasi teng") : x > y ? console.log("x:", x) : console.log("y:", y);

// let day1 = "Dushanba;"
// let day2 = "Shanba";

// switch ("Juma") {
//     case "Dushanba":
//         console.log(`Bugun ${day1}`);
//         break;
//     case "Shanba":
//         console.log(`Bugun ${day2}`);
//         break;
//     default:
//         console.log(":(");
//         break;
// }

// let a = 2;
// let b = -1;
// let c = -3;

// if (a>=b && b>=c) {
//     a = a * 2;
//     b = b * 2;
//     c = c * 2;
//     console.log(c);
// }else{
//     a = Math.abc(a);
//     b = Math.abc(b);
//     c = Math.abc(c);
// }

// let x=0.54;
// let y=0.09;
// let z=1.64;

// if (x >= 1 && x <= 3) {
//     console.log(x);

// }
// if (y >= 1 && y <= 3) {
//     console.log(y);

// }
// if (z >= 1 && z <= 3) {
//     console.log(z);

// }

// for (let i = 1; i <= 20; i++) {
//     if(i%2 !== 0)
//         console.log(i);
// }

// let a=3;
// let b;

//     b=a**3
//     console.log(b);

// let r = 3;
// let x;

// x = 4 * Math.PI * r**2

// console.log(x);

// let a=8;
// let b=2;
// let h=9;
// let s;

// s=(a+b)*h/2

// console.log(s);

// let x=2;

// a=60*60*24*365*x
// b=a/1000
// console.log(b);

// let n=4;
// let x;

// x = (n+1)*n/2 //1dan n gacha bolgan sonlar yig'indisi

// console.log(x);

// let a=0.54;
// let b=0.09;
// let c=1.64;

// if (a>=1 && a<=3) {
//      console.log(a);

// }
// if (b>=1 && b<=3) {
//     console.log(b);

// }
// if (c>=1 && c<=3) {
//     console.log(c);

// }

// let x=1;
// let y=8;
// let z=7;

// if (x+y>z && x+z>y && x+y>z) {
//     console.log("Yes");             //uchburchak mavjud yoki mavjud emasligini topish
// }else{
//     console.log("No");

// }

// let a = 3;
// let b = 4;
// let c = 1;

// let x1, x2;

// d = b ** 2 - 4 * a * c;

// if (d > 0) {
//   x1 = (-b - Math.sqrt(d)) / (2 * a);
//   x2 = (-b + Math.sqrt(d)) / (2 * a);
//   console.log(x1, x2);
// } else if ((d = 0)) {
//   x1 = -b / (2 * a);
//   console.log(x1);
// } else {
//   console.log("No");
// }

// let x= 0.1;
// let y= 0.2;
// let z= 0.3;

// let min = Math.min(x, y, z);

// if (x<y && x<z) {
 
  
// }

// let x = 2;
// let y = 3;
// let z = 1;


// let min = Math.min(x, y, z);

// if (x !== y && y !== z && x !== z) {
//     if (min === x) {
//         x = (y + z) / 2;
//     } else if (min === y) {
//         y = (x + z) / 2;                //Eng kichigini topib , qolgan ikkitasining yarmini qoshib chiqarish
//     } else {
//         z = (x + y) / 2;
//     }
// }

// console.log(x, y, z);

// let x = -13.07;
// let y = 6.16;

// if (x<0 && y<0) {
//     x = Math.abs(x);
//     y = Math.abs(y);
// }else if (x<0 || y<0) {
//     x = x + 0.5;
//     y = y + 0.5; 
// }
// console.log(x,y);

// let n = 9;
// let i = 1;
// let sum = 0;

// while (1 <= n) {
//     sum += 1;
//     i++;
// }
// console.log(sum);

// let n = 2;
// let i = 1;
// let sum = 0;
//  while (i <= n) {
//     sum = sum + ((-1) ** (i - 1) * Math.sin(i ** i)) / 2 ** i;
//     i++;
//  }

//  console.log(sum);

// let n = 2;
// let x = 3;

// let c = 0;

// for (let i = 1; i <= n; i++) {
//     let son = 1 / Math.pow(x, i + 1);

//     if (i % 2 === 0) {
//         c -= son;
//     } else {
//         c += son;
//     }
// }

// console.log(c.toFixed(3));

// let n = 3;
// let x = 2;

// let m = 0;
// let i = 1;

// while (i <= n) {
//     m += i / Math.pow(x, i + 1);
//     i++;
// }

// console.log(m.toFixed(3));

// let n = 2;
// let x = 3;

// let a = 0;
// let i = 1;

// while (i <= n) {
//     let term = 1 / Math.pow(x, i + 1);

//     if (i % 2 === 0) {
//         a -= qiymat;
//     } else {
//         a += qiymat;
//     }

//     i++;
// }

// console.log(a.toFixed(3));
 
let a = 3;
let b = 3;
let c = 0;
let y = 4;


for(let h = a; h <= c; h +=3){
    y=
    ((a * h + b) / (b ** 2.0 + Math.cos(h) ** 2))
    Math.sin(h ** 2.0 ) / (a * b);
}

console.log(y);

