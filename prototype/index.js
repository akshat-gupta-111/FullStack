let a = "GLA"
console.log(a.__proto__);
let obj = {
    name:"Akshat"
};
let myName = Object.create(obj)
console.log(myName.name)