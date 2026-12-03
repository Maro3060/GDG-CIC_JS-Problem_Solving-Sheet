function getGrade(mark) {
    if (mark >= 90) {
        return "A";
    } else if (mark >= 80) {
        return "B";
    } else if (mark >= 70) {
        return "C";
    } else if (mark >= 50) {
        return "D";
    } else {
        return "F";
    }
}

var subject1 = Number(window.prompt("Enter Mark of subject 1: "));
var subject2 = Number(window.prompt("Enter Mark of subject 2: "));
var subject3 = Number(window.prompt("Enter Mark of subject 3: "));
var subject4 = Number(window.prompt("Enter Mark of subject 4: "));
var subject5 = Number(window.prompt("Enter Mark of subject 5: "));

var grade1 = getGrade(subject1);
var grade2 = getGrade(subject2);
var grade3 = getGrade(subject3);
var grade4 = getGrade(subject4);
var grade5 = getGrade(subject5);

window.alert(`${grade1} ${subject1}, ${grade2} ${subject2}, ${grade3} ${subject3}, ${grade4} ${subject4}, ${grade5} ${subject5}`);