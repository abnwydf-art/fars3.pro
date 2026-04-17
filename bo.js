//console.log(+"5" + +"4");
//console.log(parseFloat("4.5fars"));
//document.querySelector("p").style.color = "red";
//document.querySelector("p").style.fontSize = "100px";
//var name = "fars";
//var age = 17;
//console.log(`my name is${name} my old is${age}`);
//console.log(Number.MAX_SAFE_INTEGER);
//console.log(Number.isSafeInteger(1111111));
//console.log(Number.isInteger("3"));
//console.log(Math.abs(-5));
//console.log(Math.sqrt(4));
//console.log(Math.pow(4, 3));
//console.log(Math.round(10.5));
//console.log(Math.min(10, 9, 8, 7));
// let za = window.prompt();
// console.log(0.025 * za + "ريال");
//let name = "fars ";
//console.log(name.repeat(4));
//let name = "fars";
//console.log(name[0]);
//let name = "I love you";
//onsole.log(name.slice(2));
//let name = "fars";
//console.log(name.split());
//var age = 10;
//if (age >= 50) {
//console.log("very old :" + age);
//}
//if (age < 50) {
//console.log("yong");
//}
//var age = 30;
//if (age > 50) {
// console.log("very old");
//}
//if (age < 40) {
//console.log("yuong");
//}

//let name = "hello fars";
//console.log(name.slice(1));
//indexOfتظهر رقم الحرف
//includes true or false
// startwithهل هي تبدا في هذاالحرف
//Array
//let name = ["fars", "ahmd", "abdullh", "owed"];
//let age = [17, 24, 27, 30];
//console.log(`hello ${name[1]} old ${age[1]}`);
//let name = ["fars", "ahmd", "owed"];
//name[1] = "abdullh";
//console.log(name);
//let name = ["fars", "ahmd", "owed"];
//name.push("abdullh");
//console.log(name); البوش تضيف عنصر زياده في الاري نهايه القاىمه
//unshiftتضيف في بدايه الاري
//shift (delet  statr indax aryy)
//pop (delet finle aryy)
//let name = [100, 200, 300, 400];
//let max = Math.max(...name); بتطلع لك اكبر رقم في القاىمه
//console.log(max);
//let age = 10;
//let agee = 30;

//if (age > agee);
//let result = age > agee;
//{
//console.log(result); تعطيك نتيجه صح وغلط
//}
///let user = 1000;
//let my = 8000;
//let F = user > my;
//if (F) {
//console.log("can buy");
//}
//if (!F) {
// console.log("can,t buy");
//}
//concat تجمع لك قامتاين مع بعض
//let ask = prompt("enter your email");
//let email = "fars.gamill.com";
//console.log(ask.toLowerCase == email);
//let em = prompt("entr em");
//let me = "farsahmd";
//console.log(em.toLowerCase().trim() == me);
//let emil = prompt("enter your ");
//let co = "fars";
//if (co == emil) {
//console.log("welcom");
//} else {
// console.log("not");
//}
//== valus
//===valus and data type
//!=لاتساوي او لا
//&& (and)
//|| (or)
//let name = prompt("welcome");
//let paswrd = prompt("send");
//if (name == "fars" && paswrd == "112233") {
//console.log("hiii");
//}

//if (rol.toLowerCase("seo"))

//let mom = document.querySelector("h1");
//mom.style.color = "below";
//mom.style.fontSize = "100px";
//mom.style.background = "red";

//let name = prompt("hi");

//switch (name) {
// case "ME":
// document.write("updet.secrt");

// break;
//case "be":
// document.write("hello");

// break;
//}
//for (let i = 0; i < 10; i += 2) {
// console.log(i);
//}
//let name = ["fars", "ahmd", "abdullh", "owed", "0566565056"];
//for (let i = 5; i >= 0; i--) console.log(name[i]);
//for (let i = 0; i <= 3; i++) {
//console.log("fars" + i);
//}
//let name = ["fars", "ahmd", "12331"];
//for (let i = 0; i < 3; i += 1) {
//console.log(name[i]);
//}
/*
let car = ["baw", "gmc", "mg"];
let model = [2020, 2022, 2023];
let colr = ["blac", "below", "red"];

f/or (let i = 0; i < 3; i += 1) {
  console.log(`cars :${car[i]} `);
}
for (let j = 0; j < model.length; j += 1) {
  console.log(`mod:${model[j]}`);
}
for (let f = 0; f < colr.length; f += 1) {
  console.log(`color:${colr[f]}`);
}
console.log("____");
*/
/*
let name = ["fars", "ahmd", "owed", 1, 2, 3, 4];

for (let i = 0; i < name.length; i += 1) {
  if (typeof name[i] == "number") continue;
  console.log(name[i]);
}
  */
/*
let i = 0;
while (i < 3) {
  document.write("<h1>hello</h1>");
  i++;
}
*/
/*
function name(hello) {
  console.log("heloo" + " " + hello);
}
name("fars");
name("owed"); 
*/
/*
function age(old) {
  let result = old * 365;
  console.log(result);
}
age(22); 
*/
/*
function pro(price, taxes, ads) {
  let product = price + taxes;
  let result = product + ads;
  console.log(result);
}
pro(200, 2.5, 10);
pro(100, 1.5, 15);
*/
/*
function fars(price, taxes, abs) {
  let product = price + taxes;
  let result = product + abs;

  console.log(result);
}
fars(500, 2, 0);

var fa = ["fars", " ", "ahmd", " ", "owed"];
fa.push(" abdullh");
for (var i = 0; i < fa.length; i++) {
  document.write(fa[i]);
}
*/
/*
function pro(price, taxes, ads) {
  let product = price + taxes;
  let result = product + ads;
  return result;
}
let x = pro(100, 5, 7, 10);
console.log(x / 2);
*/
function login() {
  let pass = document.querySelector(".a").value;
  let user = document.querySelector(".f").value;
  if (pass == "1@3$5678" && user == "fars") {
    alert("weclom");
    window.location = "f.html";
  } else {
    alert("not corct");
  }
}
/*function day(age) {
  result = age * 365;
  return result;
}
let x = day(26);
console.log(x);
function hour(age, x) {
  result = x * 24;
  return result;
}
hour();
console.log(x * 24 + "  " + "hour");
*/
/*
let f = ["fars", "ahmd", "owed"];
{
  for (let fa = 0; fa < 3; fa += 1) console.log(f[fa]);
}
*/
let fa = ["fars", "ahmd"];
{
  fa.push("abdullh");
  for (let f = 0; f < 2; f = +1) console.log(fa);
}
