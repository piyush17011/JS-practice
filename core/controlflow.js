// let user="Piyush";
// if(user){
//     console.log("User is here");
// }
// else{
//     console.log("Not here");
    
// }

// let month = "Maya";
// switch(month){
//     case "January" : console.log(1); break;
//     case "Febrauary" : console.log(2); break;
//     case "March" : console.log(3); break;
//     case "April" : console.log(4); break;
//     case "May" : console.log(5); break;
//     case "June" : console.log(6); break;
//     case "July" : console.log(7); break;
//     case "August" : console.log(8); break;
//     case "September" : console.log(9); break;
//     case "October" : console.log(10); break;
//     case "November" : console.log(11); break;
//     case "December" : console.log(12); break;
//     default : console.log("No month"); 
// }

//loops
// for(let i=1;i<=5;i++){
//     console.log(i);
// }

// let num=5
// while(num>0){
//     console.log(num);
//     num--;
// }

// let times=3;
// do{
//     console.log("Happy Birthday Yeshu "+times);
//     times--;
// }
// while(times>0);

//break and continue
// for(let i=1;i<=10;i++){
//     if(i==3) continue;   //skip 3
//     if(i==5) break;      //breaks loop and wont print 5
//     console.log(i);
// }

//function vs expression
//function -> reusable code block 
// console.log(add(2,2)); //hoisting
// function add(a,b){
//     return a+b;
// }
// console.log(add(1,2));

//expression->
// const multiply = function(a,b){
//     return a*b;
// }
// console.log(multiply(4,5));

//arrow function ES6->
const subtract = (a,b) => {return a-b};
console.log(subtract(10,5));

//Parameter vs Argument
//Parameter = definition side
//Argument = calling side
// function greet(name){                //parameter
//     console.log("Hello "+ name);
    
// }
// greet('Piyush');                     //argument


//Spread Vs Rest (...)
//Spread is used to spread values
//Rest operator is used to collect

//spread example with array
// let arr=[1,2,3]
// console.log(arr);
// console.log(...arr);
// let ar1 = [1,2,3];
// let b = [...ar1,5,6];
// console.log(b);


//rest example with array
// let arr1=[1,2,3];
// let arr2=[4,5,6];
// function display(...numbers){
//     return numbers;
// }
// console.log(display(arr1,arr2));


//callback function ->A callback function is a function that 
// is passed as an argument to another function and is called later.

function add(a,b){
  return a+b;
}
function multiply(a,b){
    return a*b;
}
function calculate(a,b,operation){
    return operation(a,b);
}

console.log(calculate(10,5,add));
console.log(calculate(20,10,multiply));