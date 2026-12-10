// app.js — imports the logic and displays it. No calculations happen here.

import {
  getAllStudents,
  findStudentById,
  getStudentsAbove80,
  getAverageMarks
} from "./student.js";

import {
  namesToUpperCase,
  getHighestScorer,
  getLowestScorer
} from "./utils.js";

// --- small display helpers -------------------------------------------------

// Get all students
const allStudents = getAllStudents();
console.log(allStudents);


// 1. Display All Students
function displayAllStudents(list, elementId) {

    let table = `
        <table border="1">
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Department</th>
                <th>Marks</th>
            </tr>
    `;

    list.forEach((student) => {

        table += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.department}</td>
                <td>${student.marks}</td>
            </tr>
        `;

    });

    table += `</table>`;

    document.getElementById(elementId).innerHTML = table;
  }
  

document.getElementById("all-students").addEventListener("click", function () {
displayAllStudents(allStudents, "div-1");

});

// 2. Display Names in Uppercase
function displayUpperNames(list) {

    let result = "Names in uppercase: ";

    for (let i = 0; i < list.length; i++) {

        result += `
            <span>
                ${list[i].name.toUpperCase()}
            </span>
        `;
    }

    document.getElementById("upper-names").innerHTML = result;
}
document.getElementById("upper-btn").addEventListener("click", function () {

    displayUpperNames(allStudents);

});



let searchBtn=document.getElementById("search-btn");
let studentIdInput=document.getElementById("student-id")
let studentResult=document.getElementById("student-result")
searchBtn.addEventListener("click", function () {
    const id =+(studentIdInput.value);
    const student = findStudentById(id);
    if (student) {
        studentResult.innerHTML = ` 
                        <div class="card"> 
                            <h3>${student.name}</h3>
                             <p><b>ID:</b> ${student.id}</p>
                              <p><b>Age:</b> ${student.age}</p> 
                              <p><b>Department:</b> ${student.department}</p>
                               <p><b>Marks:</b> ${student.marks}</p> 
                               </div>
                                `;
    } else {
        studentResult.innerHTML = ` 
                                <p>Student not found.</p> 
                                `;
    }
});


// 4. Students Above 80 Marks

document.getElementById("above80-btn").addEventListener("click", function () {

    let above80 = getStudentsAbove80();

    displayAllStudents(above80, "above-80");

});


// 5. Average Marks
document.getElementById("average-btn").addEventListener("click", function () {

    let average = getAverageMarks();

    document.getElementById("average-marks").innerHTML =
        "Average Marks: " + average.toFixed(2);

});


// 6. Highest Scorer
document.getElementById("highest-btn").addEventListener("click", function () {

 let highest = getHighestScorer(allStudents);

    document.getElementById("highest-scorer").innerHTML = `
        Name: ${highest.name}<br>
        Marks: ${highest.marks}
    `;

});


// 7. Lowest Scorer
document.getElementById("lowest-btn").addEventListener("click", function () {

    let lowest = getLowestScorer(allStudents);

    document.getElementById("lowest-scorer").innerHTML = `
        Name: ${lowest.name}<br>
        Marks: ${lowest.marks}
    `;

});



// 8. Console Output
console.log("All Students:", allStudents);

console.log("Student with ID 3:", findStudentById(3));

console.log("Students scoring above 80:", getStudentsAbove80());

console.log("Average Marks:", average);

console.log("Highest Scoring Student:", highest);

console.log("Lowest Scoring Student:", lowest);