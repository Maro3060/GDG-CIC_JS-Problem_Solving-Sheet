var num = Number(window.prompt("Enter Number: "));
var result = 0;
var i = 1;

while(i <= num) {
    result += i;
    ++i;
}

window.alert(result);
