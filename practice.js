const students =[];
function addStudent(name, subject, score){
    const student = {name, subject, score};
    students.push(student);
    console.log(student, "Student added successfully")
}
addStudent("Mark", 'Biology', 80)
addStudent('Tushar', 'Chemistry', 81)
addStudent('Simi', 'Computer', 78)
function findStudent(name){
    const found = students.find (student => student.name === name);
    if (found){
    console.log ('Student details')}
        else{
            console.log('student not found')
        }
}
findStudent('Mark')
findStudent('Simi')
findStudent('Dami')
function updateScore(name, score){
    const newScore = students.find(student => student.name=== name);
   
    if (newScore){newScore.score = score;
    console.log(students)}
    else{ console.log ("No Student Data");
    
}}
updateScore("Mark", 70)
updateScore("Tushar", 88)
updateScore("Sami", 80)