var subject1 = Number(window.prompt("Enter Mark of subject 1: "));
var subject2 = Number(window.prompt("Enter Mark of subject 2: "));
var subject3 = Number(window.prompt("Enter Mark of subject 3: "));
var subject4 = Number(window.prompt("Enter Mark of subject 4: "));
var subject5 = Number(window.prompt("Enter Mark of subject 5: "));

var total = subject1 + subject2 + subject3 + subject4 + subject5;
var avg = (subject1 + subject2 +subject3 + subject4 + subject5) / 5;
var per = (total / 500) * 100;

window.alert(`total: ${total}, average: ${avg}, percentage: ${per}%`);