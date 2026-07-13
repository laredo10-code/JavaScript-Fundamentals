const frontend = ["HTML", "CSS", "JS"];
const backend = ["Node", "Express"]
const stacks = [ ...frontend, ...backend];

console.log(stacks)

const person ={
    name: "Laredo",
    age: 26
};
const update = {country: "Nigeria"};
const personUpdate = {...person, ...update};

console.log(personUpdate)

function sayName (name="Dear"){
    console.log("Hello " + name)
};
sayName();

function multiply (a, b =1){
    console.log(a * b)
}
multiply(5)
multiply(5,4)

function student(subject="Computer Science"){
    console.log(subject)
}
student()
student("physics")
