const teacher ={
    name: "Mr James",
    subject: "Physics",
    age: 30,
    salary: 200000
};
const{name, subject, age, salary} = teacher;
console.log(teacher);
console.log(salary);

const colors =[ "Red", "Blue", "Green", "Yellow"];
const [first, second, third] = colors;

console.log(first)
console.log(third)