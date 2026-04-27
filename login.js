window.onload= function(){
var storeduser = JSON.parse(localStorage.getItem("user"))
if (storeduser) {
    document.getElementById("email1").value = storeduser.email
}}

function login() {
    var email1 = document.getElementById("email1").value
    var password1 = document.getElementById("password1").value
    var storeduser = JSON.parse(localStorage.getItem("user"))
if(!storeduser){
    alert("No user found")
}


if(storeduser.email===email1 && storeduser.password===password1){
    alert("login successful")
}
else(alert("invalid credentials"))
window.location.href="post.html"
}