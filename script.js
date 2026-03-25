function welcomeUser() {
    alert("Access Granted! Welcome to the Future.");
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert(" All fields are required!");
        return false;
    }

    alert("Message transmitted successfully!");
    return true;
}