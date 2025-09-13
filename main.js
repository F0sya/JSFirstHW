// if else 1
console.log("if-else #1");
let age = prompt("Введіть ваш вік:");
if (age < 18) {
    console.log("Доступ заборонено");
}
else if (age >= 18 && age < 60) {
    console.log("Доступ дозволено");
}
else {
    console.log("Рекомендується відпочинок");
}
// 2
console.log("#2");
let numFirst = prompt("Введіть перше число:");
let numSecond = prompt("Введіть друге число:");
let operation = prompt("Введіть операцію (+, -, *, /):");

switch(operation) {
    case "+":
        alert(`Результат: ${Number(numFirst) + Number(numSecond)}`);
        break;
    case "-":
        alert(`Результат: ${Number(numFirst) - Number(numSecond)}`);
        break;
    case "*":
        alert(`Результат: ${Number(numFirst) * Number(numSecond)}`);
        break;
    case "/":
        if (numSecond != 0) {
            alert(`Результат: ${Number(numFirst) / Number(numSecond)}`);
        }
        else {
            alert("Помилка: ділення на нуль");
        }
        break;
    default:
        alert("Невідома операція");
        break;
    }

// cycles 1
console.log("Cycles\n#1");

for (let i = 1; i <= 50; i++) {
    if(i % 2 == 0){
        console.log(i);
    }
}
// 2
console.log("#2");
let sum = 0;
for(let i = 1; i <= 100; i++){
    sum += i;
}
console.log(`Сума чисел від 1 до 100: ${sum}`);
// 3
console.log("#3");
let userInput = prompt("Введіть щось(stop для виходу):");
while(userInput.toLowerCase() !== "stop"){
    userInput = prompt("Введіть щось(stop для виходу):");
}
// functions 1
console.log("funcs #1");
function isPrime(num){
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}
console.log(isPrime(11)); 
console.log(isPrime(4));
// 2
console.log("#2");
function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log(reverseString("hello"));
console.log(reverseString("JavaScript"));
// 3
console.log("#3");
function getFactorial(n) {
    if (n < 0) return null;
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(getFactorial(5));