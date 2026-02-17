function validate (e) {
    e.preventDefault()
    
    const email= document.getElementById("email").value
    console.log(email)
    const password= document.getElementById("password").value
    console.log(password)
    const age= document.getElementById("age").value
    const msg= document.getElementById("message")

    let message= "";
    if(email==""){
        message="please enter email"
        msg.style.color= "red"
    } 
    else if (password==""){;
        message="please enter password"
        msg.style.color="red"}
    else if (age==""){
        message="please enter age"
        msg.style.color="red"
    }
    else if (age<18){
        message=" you are not eligible for voting "
        msg.style.color="red"
    }
    else{
        message=" eligible for voting "
        msg.style.color="green"
    }


    msg.innerHTML= message;





}

document.getElementById("loginForm").onsubmit = validate;