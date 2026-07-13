const students =[
    {        name:'Mark', subject: 'Biology', score: 80    },
    {        name:'Simi', subject:'Computer', score: 78 },
    {        name:'David', subject:'Biology', score: 90 },
    {        name: 'John', subject:'Physics', score: 60 },
    {        name: 'Grace', subject: 'Biology', score: 45 }
]
function allStudent(name, subject, score){
    const student= students.find(student=>student.name === name)
    console.log(student)}
    allStudent("Mark",)
    allStudent("John")
    allStudent("David")
    allStudent("Grace")
    allStudent("Simi")

    
function addStudent(name, subject, score){
    const newStudent ={ name, subject, score};
    students.push(newStudent)
    console.log(newStudent)
}
addStudent("Simbi", "Chemistry", 80);
addStudent("Dami", "Math", 74);
addStudent("Sarah", "Chemistry", 80);
addStudent("Dan", "Chemistry", 30);
addStudent("Segun", "Computer", 48)

function biologyStudent( subject){
    const onlyBiology = students.filter(student=>student.subject=== "Biology",)
    console.log(onlyBiology)
}
biologyStudent("Biology")

function bestStudents (name,subject, score ){
    const aStudent= students.filter(student=>student.score >=80)
    console.log(aStudent)
}
bestStudents(72)
function failStudents(name, subject, score){
    const fStudent =students.filter(student =>student.score <=60)
    console.log(fStudent)
}
failStudents(60)
function topStudents( score){
    const tStudent = students.map(student =>{
    if (student.score >=75){
        return student.name;
    }
    else {return "A Student"}
    });
console.log(tStudent)}
topStudents(75)