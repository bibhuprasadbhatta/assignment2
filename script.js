function signup(){

let email = document.getElementById("signupEmail").value;
let password = document.getElementById("signupPassword").value;
let confirm = document.getElementById("confirmPassword").value;

if(email=="" || password=="" || confirm==""){
alert("Please fill all fields");
return;
}

if(password !== confirm){
alert("Passwords do not match");
return;
}

localStorage.setItem("email",email);
localStorage.setItem("password",password);

alert("Signup successful");

window.location="login.html";

}


function login(){

let email=document.getElementById("loginEmail").value;
let password=document.getElementById("loginPassword").value;

let storedEmail=localStorage.getItem("email");
let storedPassword=localStorage.getItem("password");

if(email===storedEmail && password===storedPassword){

alert("Login successful");

}else{

alert("Invalid email or password");

}

}