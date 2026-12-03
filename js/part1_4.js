var num1 = Number(window.prompt("Enter your first number: "));
var num2 = Number(window.prompt("Enter your second number: "));
var num3 = Number(window.prompt("Enter your third number: "));
var max = 0;
var min = 0;

if(num1 >= num2 && num1 >= num3) {
    max = num1;
} else if (num2 >= num1 && num2 >= num3) {
    max = num2;
} else if (num3 >= num1 && num3 >= num2) {
    max = num3;
}

if(num1 <= num2 && num1 <= num3) {
    min = num1;
} else if (num2 <= num1 && num2 <= num3) {
    min = num2;
} else if (num3 <= num1 && num3 <= num2) {
    min = num3;
}

window.alert(`${max} is the max and ${min} is the min`)
