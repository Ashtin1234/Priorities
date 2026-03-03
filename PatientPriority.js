document.getElementById("mysubmit").onclick = function(){

let age = Number(document.getElementById("age").value);
let fever = document.getElementById("fever").value.toLowerCase();
let Emergency = document.getElementById("Emergency").value.toLowerCase();
let message = "";


if(Emergency === "yes"){
    message = "Immediate Action Required";
}
else if(age > 60){
    if(fever ==="yes"){
        message = "High Priority";
    }

    else{
        message = "As you are above the age of 60, you will have to be regularly checked out";
    }
}
else if(fever === "yes"){
      message = "Normal Priority Fever Case";
    }
else{
    message = "GO HOME "
}
document.getElementById("message").textContent = message;
}