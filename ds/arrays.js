//arrays -> store multiple values in single variable
// let arr = [0,1,2,3,4];
// arr[0] = 11;
// // arr.push(5);
// // arr.push(6);
// arr.pop();
// for(let i=1;i<arr.length;i++){
//     console.log(arr[i]);
// }
// console.log(arr);
// console.log(arr.length);

//ARRAY is REFERENCE type
// let arr1 = [1,2,3];
// let arr2 = arr1;
// arr2.push(4);
// console.log(arr1);

//ARRAY methods : map,filter,reduce

// 1️⃣ map() → Transform each element
// 👉 Returns a new array
// 👉 Does not change original array

// let arr = [1,2,3,4];
// let squared = arr.map(n => n*n);
// console.log(squared);

// // 2️⃣ filter() → Select elements
// // 👉 Returns a new array
// // 👉 Based on condition

// let filteredElements = arr.filter(n => n%2==0);
// console.log(filteredElements);

// // 3️⃣ reduce() → Combine into single value
// // 👉 Returns one value

// let reduced = arr.reduce((acc,curr)=>{
//         return acc+curr;
// },0);
// console.log(reduced);

//SLICE VS SPLICE
// 1️⃣ slice() → Extracts
// 👉 Does NOT change original array
// 👉 Returns a new array
// SYNTAX : array.slice(start, end) // end not included
// let arr = [1,2,3,4,5,6,7,8];
// let newArr = arr.slice(0,5);
// console.log(arr);
// console.log(newArr);

// 2️⃣ splice() → Changes original array
// 👉 Can add, remove, or replace
// 👉 Returns removed elements
// SYNTAX : array.splice(start, deleteCount, item1, item2)
// let arr = [0,1,2,3,4,5,6];
// let spliced = arr.splice(0,4);  //arr.splice(0,4,0,1,2,3)
// console.log(arr);  //orignal array changed -> 4,5,6
// console.log(spliced); //removed elements -> 0,1,2,3

// //📘 ARRAY DESTRUCTURING
// 👉 Extract values into variables

// let arr =[1,2,3];
// let nums = arr;
// let [a,b,c] = arr;
// console.log(nums);
// console.log(c);



