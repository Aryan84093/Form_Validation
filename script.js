let form = document.querySelector("#myForm");
let email= document.querySelector("#email");
let password  = document.querySelector("#password");
let p_email = document.querySelector("#emailError");
let p_pass = document.querySelector("#passwordError");


form.addEventListener("submit",(dets)=>{
    dets.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let email_ans = emailRegex.test(email.value);
    console.log(email_ans);
    if(email_ans===false){
        p_email.textContent="Invalid Email";
    }
    else{
        p_email.textContent="";
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    let pass_ans = passwordRegex.test(password.value)
    console.log(pass_ans)
    if(pass_ans === false){
        p_pass.textContent = "Invalid password";
    }
    else{
        p_pass.textContent="";
    }
})