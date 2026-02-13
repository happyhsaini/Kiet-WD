let fruits = ["Apple","Banana","Cherry"];
console.log(fruits); // output: ["Apple","Banana",Cherry]

let numbers = new Array(10,20,30);
console.log(numbers); //output: [10,20,30]

let fruits1 = ["Apple","Banana","Cherry"];
console.log(fruits1[0]); //output: Apple
console.log(fruits1[2]); //output: Cherry

//let fruits3 = ["Apple","Banana"];
//fruits3.log("cherry");
//console.log(fruits3);

let fruits5 = ["Banana","Cherry"];
fruits5.shift();
console.log(fruits5);

let fruits6 = ["Apple","Banana"];
fruits6.pop();
console.log(fruits6);

let fruits7 = ["Banana","Cherry"];
fruits7.unshift("Apple");
console.log(fruits7);

let arr1 = [1,3,4];
let arr2 = [5,6,7];
let combined = arr1.concat(arr2);
console.log(combined);

