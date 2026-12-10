// utils.js — generic helpers. They take a list and return something.
// They never touch the students array directly, which is what makes them reusable.

// 1. Convert student names to uppercase
export function namesToUpperCase(list) {
  return list.map(student => student.name.toUpperCase());
}

// 2. Find the highest-scoring student
export function getHighestScorer(list) {
  return list.reduce((top, student) => (student.marks > top.marks ? student : top));
}

// 3. Find the lowest-scoring student
export function getLowestScorer(list) {
  return list.reduce((low, student) => (student.marks < low.marks ? student : low));
}