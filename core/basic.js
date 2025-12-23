//let vs var vs const
{
    let letName = "Piyush";
    var varName ="Piyush";
    const constName = "Piyush";
}
// console.log(letName);    //block scope so error
// console.log(varName);    //function scope so no error
// console.log(constName);  //block scope so error

// function printName(){
//     var name = "piyush";
//     console.log(name);
// }
// printName();

// //Data Types: Primitive(store single values) vs Non Primitive(store multiple values)
// //Primitive DataType  : String ,Boolean, Number, undefined, null
// //Non-Primitive DataType : Array, Object, Function

// let string = "Pat Cummins";
// let isLoggedIn = false;
// let a = 10;
// let value = undefined;
// let nullish = null;
// console.log(typeof string);
// console.log(typeof isLoggedIn);
// console.log(typeof a);
// console.log(typeof value);
// console.log(typeof nullish);

//Non-Primi : Array, Object, Function
//Array -> collection of elements of different or similar datatypes
let arr = [1,2,3,4,"Piyush"];
arr.push(5);
console.log(arr);

//Object -> key value pair
let obj = {name:"JJ",rollNo:67};
console.log(obj.rollNo);

//Function -> reusable block of code
function printSybau(){
    console.log("Sybau");
}
printSybau();

// Type coercion and comparison:
console.log("5" + 1);  //concat 51
console.log(5 - "1");  //5-1 4
console.log(true + false); //1+0 1

let a = 1; 
let b = true;
if(a==b){                 //this gives true, if we also want to check type we use ===
    console.log(true);
}




// Operators: Ternary (imp)
// ?:
let score = 76;
let passingStatus = (score>75) ? "Pass" : "Fail";
console.log(passingStatus);

// give me the largest of the 3 a,b,c

// let a = 10;
// let b = 51;
// let c = 1;

let ans = (a>b) ? ((a>c)? a : c) : ((b>c)?b:c) 
console.log(ans);


// Nullish coalescing ?? and Optional Chaining ?.

let user = undefined;
let userName = {};
console.log(user ?? "no val")
console.log(user?.name);