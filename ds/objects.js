// 1️⃣ What is an Object?
// An object stores data in key–value pairs.
let obj = {
    name : "Piyush",
    rollno : 2,
    greet: function(){
        console.log("Hello "+ this.name);
    }
};
//dot operator : obj.name=""
obj.name="Aayush";
obj.greet();
console.log(obj);

for(let key in obj){
    console.log(key,obj[key]);
}
