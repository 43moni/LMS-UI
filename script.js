
function loginUser(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "" || password === ""){
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("studentName", username);
    window.location.href = "dashboard.html";
}

function logout(){
    localStorage.removeItem("studentName");
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", function(){
    let name = localStorage.getItem("studentName") || "Arjun Mehta";

    let welcome = document.getElementById("welcomeText");
    if(welcome){
        welcome.innerText = "Welcome, " + name;
    }

    let profileName = document.getElementById("profileName");
    if(profileName){
        profileName.innerText = name;
    }
});
