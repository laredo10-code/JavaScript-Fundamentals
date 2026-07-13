const students = [
]
function addStudent(name, subject, score){
    const student = {name, subject, score};
    if (!student){
        console.log("student already exist")
    }
        students.push(student);
};
addStudent ("David", "English", 75);
addStudent ("Grace", "Biology", 90)
addStudent ("John", "Mathematics", 65)
addStudent ("Mary", "Chemistry", 88)
addStudent ("Samuel", "Physics", 70)
console.log(students)

function findStudent(name){
    const found= students.find(student =>student.name === name);
    if (found){
        console.log("Student exists");
    }
    else{
        console.log("Student not found")
    }}

findStudent ("Grace")
findStudent("Samuel")
findStudent("Laredo")

function findStudentBySubject(subject){
    const offerSubject = students.find(student =>student.subject === subject)
    console.log(offerSubject)
}
findStudentBySubject("Physics")
findStudentBySubject("Chemistry")
function findStudentByName(name){
    const found = students.find(student =>student.name === name)
    console.log(found);
    if (found){
        console.log("Student not found");
    } else{
        console.log("Student exists");
    }}

findStudentByName("David")


