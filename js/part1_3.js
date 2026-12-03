var num = Number(window.prompt("Enter Number: "));

if(num > 0) {
    window.alert(`${num} Positive`);
} else if(num < 0) {
    window.alert(`${num} Negative`);
} else {
    window.alert("Zero is not positive or negative");
}