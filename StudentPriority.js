document.getElementById("mysubmit").onclick = function(){
    
let age = Number(document.getElementById("age").value);    
let mark = Number(document.getElementById("mark").value);
let special = document.getElementById("special").value.toLowerCase();
let message = "";

if(special === "yes"){
    message = "Immediate Admission";
}
else if(age <= 5){
message = "You are not required to fill the form out"
}

else if(mark > 90)

message = "Merit based priority"

else if(mark > 80)
    message = "Secondary Merit based priority"

else{
    message = "Added to waiting list"
}

document.getElementById("message").textContent = message
}