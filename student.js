// students.js — student data and all student-related logic

export const students = [
  { id: 1, name: "Arun",   age: 21, department: "CSE", marks: 85 },
  { id: 2, name: "Divya",  age: 20, department: "ECE", marks: 78 },
  { id: 3, name: "Karthik", age: 22, department: "MECH", marks: 92 },
  { id: 4, name: "Meera",  age: 21, department: "CSE", marks: 67 },
  { id: 5, name: "Ravi",   age: 23, department: "IT",  marks: 88 }
];

// 1. Get all students
export function getAllStudents() {
  return students; 
}

// 2. Find a student by id
 export function findStudentById(id){
    return students.find(function(student){
        return student.id===id;
    });
}

// 3. Get students who scored above 80
export function getStudentsAbove80() {
  return students.filter(student => student.marks > 80);
}

// 4. Get the average marks
export function getAverageMarks() {
  const total = students.reduce((sum, student) => sum + student.marks, 0);
  return total / students.length;
}