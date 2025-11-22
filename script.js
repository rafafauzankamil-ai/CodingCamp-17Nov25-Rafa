welcomeMessage() ;

function welcomeMessage() {
    let userName = prompt("Please enter name:");

    if (userName ==''|| userName == null) {
        userName = 'Guest';
    }
    document.getElementById("welcome-speech").innerHTML = "Welcome, " + userName + "!";

}
function validateForm() {
}