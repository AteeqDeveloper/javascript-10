let students = [
    { id: 1, name: "Ali", age: 18, marks: 85, isPresent: true },
    { id: 2, name: "Ahmad", age: 20, marks: 45, isPresent: false },
    { id: 3, name: "Zubair", age: 19, marks: 72, isPresent: true },
    { id: 4, name: "Sara", age: 21, marks: 95, isPresent: true },
    { id: 5, name: "Hina", age: 17, marks: 55, isPresent: false }
];

// QUESTION NO 1
let names = students.map(student => student.name);
console.log(names);

// QUESTION NO 2
let marks = students.map(mark => mark.marks);
console.log(marks);

// QUEATION NO 3
let resultData = students.map(student => {
    return {
        id: student.id,
        name: student.name,
        marks: student.marks,
        result: student.marks >= 50 ? "Pass" : "Fail"
    };
});

console.log(resultData);

// QUESTION NO 4
let upperNames = students.map(student => student.name.toUpperCase())
console.log(upperNames)


// QUESTION NO 5 
let preStudents = students.filter(student => student.isPresent === true)
console.log(preStudents)

// QUESTION NO 6
let passStudents = students.filter(pass => pass.marks > 50)
console.log(passStudents);

// QUESTION NO 7
let failStudents = students.filter(fail=> fail.marks < 50)
console.log(failStudents);

// QUESTION NO 8
let olderStudent = students.filter(old => old.age >= 18)
console.log(olderStudent);

// QUESTION NO 9
let studentPass = students.filter(pass => pass.marks > 50).map(student => student.name)
console.log(studentPass);

// QUESTION NO 10
let absentStudent = students.filter(absense => !absense.isPresent).map(student => student.name.toUpperCase())
console.log(absentStudent);

// QUESTION NO 11
let preStudentId = students.filter(preStudentId => preStudentId.isPresent).map(student => student.id)
console.log(preStudentId);