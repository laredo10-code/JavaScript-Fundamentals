const students = [

];
function addStudent(name, score){
    const newStudent = {name, score};
    console.log(newStudent)
}
addStudent("Mark", 80)
addStudent("Simi", 70)
addStudent("John", 60)
addStudent("David", 90)
addStudent("Grace", 45)

function topStudent(){
    const aStudents = students.filter(student => student.score = score >= 70);
    console.log(aStudents)
}
topStudent()

function names(name, subject ){
    const studentNames = students.find(student => student = name === "Mark")
    console.log(studentNames)
}
names()