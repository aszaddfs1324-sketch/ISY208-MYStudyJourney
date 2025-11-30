function sowMessage(){
alert("Welcome to my website");
}


function validateForm(){
var name=document.getElementById("name").value;
var email=document.getElementById("email").value;
var message=document.getElementById("message").value;

if(name==""&&email==""&&message==""){
alert("please fill all fields");
return false;
}


if(name==""){
alert("please fill in the name field");
return false;
}
if(email==""){
alert("please fill in the email field");
return false;
}


if(message==""){
alert("please fill in the message field");
return false;
}



alert("your message has been sent,Thanks");
return true;
}