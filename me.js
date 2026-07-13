const students = [];
let student ={
    name: "Hamzat",
    subject: "Computer",
    score: 80
}
let studentTwo ={
    name: 'Onabanjo Fiyinfoluwa',
    subhect: "Computer",
    score: 89
}

function addStudent(name, subject, score){
    const student = {name, subject, score};
        students.push(student);
};
addStudent("Thomas David", "Mathematics", 70);
addStudent("Hamzat Salam", "Mathematics", 70);
addStudent("Onabanjo Fiyinfoluwa", "Mathematics", 80);
students.push(studentTwo)

function findStudent(name){
    const found = students.find(student =>student.name === name);
        console.log(found)
};
findStudent("Hamzat Salam")

function updateScore(name, newScore){
    const student = students.find(student => student.name === name);
    student.score = newScore;
}
updateScore("Thomas David", 98)
addStudent("Adekoya Dami", "Mathematics", 99)

function changeSubject(name, newSubject){
    const student = students.find(student => student.name === name);
    if (!student){
        console.log("student not found");
        return;
    }
    student.subject = newSubject;
}
changeSubject("Thomas David", "Computer", "Hamzat Salam", "Biology")
console.log(students);
