// 1 ==============================
let text1 = "hello, kokos! It's a nice and sunny day!";
let text2 = ""; // поставте сюди щось щоб перевірити
if (text1.length !== 0 && text2.length !== 0) {
    console.log("Both text are full");
} else {
    console.log("Some of the text field isn't full");
}

// 2 ==============================
let number1 = 6;
let number2 = 5;
let resultOfSum = number1 + number2;
if (resultOfSum > 10) {
    console.log("Result Of Sum is higher than number 10!");
} else {
    console.log("Result Of Sum is lower than number 10 or equals 10!");
}

// 3 ==============================
let text3 = "Javascript is the second most friendly lang to user :)";
if (text3.includes("Javascript") || text3.includes("javascript"))  { //тут я написав "or" не просто так а щоб перевірити два слова з великої літери та з маленької
    console.log("Your text includes word Javascript!");
} else {
    console.log("Your text doesn't includes word Javascript!");
}

// 4 ==============================
let number3 = 11;
if (number3 > 10 && number3 < 20) {
    console.log("Your number is between 10 and 20!")
} else {
    console.log("Your number isn't between 10 and 20!")
}

// 5 ==============================
let name = prompt("Write your name");
let email = prompt("Write your email");
let password = prompt("Write your password");
let partOfCheck = email.indexOf("@");
let partOfCheck2 = email.lastIndexOf(".") // lastindexof піддивився в інеті тому що якщо звичайний indexoff поставити то не буде працювати 
// так як в імейлі іноді є дві крапки в началі та в кінці
if (name.length >= 3 && email.includes("@") && partOfCheck2 > partOfCheck && password.length >= 6) {
    console.log("You're successfuly fill the blank!");
} else {
    console.log("Error: some of text fields isn't right!");
}