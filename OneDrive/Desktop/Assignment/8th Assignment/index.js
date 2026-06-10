// Question 1

const fruits = ["Apple", "Banana", "Mango"];

fruits.push("Orange");
console.log(fruits);

fruits.pop();
console.log(fruits);


// Question 2

const numbers = [10, 20, 30, 40, 50];

const doubled = numbers.map(num => num * 2);
console.log(doubled);

const greaterThan25 = numbers.filter(num => num > 25);
console.log(greaterThan25);


// Question 3

const student = {
    name: "Rahim",
    age: 22
};

console.log(Object.keys(student));

console.log(student.hasOwnProperty("age"));


// Question 4

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const merged = [...arr1, ...arr2];

console.log(merged);


// Question 5

function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(10, 20, 30));


// Question 6

console.log(a);

var a = 10;