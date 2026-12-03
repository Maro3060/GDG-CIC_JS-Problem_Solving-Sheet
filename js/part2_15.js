var num = Number(window.prompt("Enter number: "));

switch(true) {
    case (num > 0):
        window.alert("Positive");
        break;

    case (num < 0):
        window.alert("Negative");
        break;

    default:
        window.alert("zero");
        break;
}
