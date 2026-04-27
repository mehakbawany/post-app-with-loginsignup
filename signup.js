



function signup() {
    var email = document.getElementById("email").value
    var password = document.getElementById("password").value
    var user = {
        email: email,
        password: password
    }
    localStorage.setItem("user", JSON.stringify(user))




}



