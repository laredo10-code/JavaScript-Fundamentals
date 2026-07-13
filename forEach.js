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
function passed(score){
    const passed90 = students.some(student =>student.score >=90)
    console.log(passed90)
}
passed()

function checkScore(score){
    const passed = students.every(student =>student.score >= 50);
    console.log(passed)
}
checkScore()
function allScores(){
    const scores = students.forEach(student =>student.score >=10 );
    console.log(scores)
}
allScores()
function hasTopStudent(){
    const scores = students.some(student => student.score >=90);
    console.log(scores)
}
hasTopStudent()
function everyonePassed(){
    const minScore =students.every(student => student.score >=50);
    console.log(minScore)
}
everyonePassed()