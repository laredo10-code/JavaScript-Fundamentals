const students =[
    {name:"Mark", subject:"Biology", score: 80},
    {name:"Simi", subject:"Computer", score: 78},
    {name:"David", subject:"Biology", score: 90},
    {name:"John", subject:"Physics", score: 60},
    {name:"Grace", subject:"Biology", score: 45}
];
function allNames(){
 const   studentNames = students.map(student=>{
       return student.name})
       console.log(studentNames)
 };
           
allNames()

function allSubjects(){
    const offeredSubjects = students.map(student =>{
        return student.subject});
        console.log(offeredSubjects)
    }
    allSubjects()

function totalScore (){
    const studentscore = students.reduce((total, student) => {
        return total + student.score;}, 
        0);
        console.log(studentscore)
}
totalScore()

function highestScore(){
    const maxScore =students.reduce((highest, student) =>{
        if(student.score > highest){
            return student.score
        }
        else{
             return highest}; 
    }, 0)
    console.log(maxScore);
    }
    highestScore()
function highestToLowest (){
    const scores = students.sort((a,b) => b.score - a.score);
    console.log(scores); 
}
highestToLowest()
function lowestToHighest(){
    const scores = students.sort ((a,b) => a.score - b.score);
    console.log(scores);
}
lowestToHighest()