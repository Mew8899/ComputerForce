document.getElementById("btnLogin").addEventListener("click", function(){

  let email = document.getElementById("loginEmail").value;
  let pass  = document.getElementById("loginPassword").value;
  let msg   = document.getElementById("loginMsg");

  if(email === "" || pass === ""){
    msg.innerHTML = "Please enter email and password";
  }else{
    msg.innerHTML = "Login submitted (demo only)";
  }

});

document.getElementById("btnRegister").addEventListener("click", function(){

  let f = document.getElementById("regFirstName").value;
  let l = document.getElementById("regLastName").value;
  let e = document.getElementById("regEmail").value;
  let p = document.getElementById("regPassword").value;
  let c = document.getElementById("regConfirm").value;
  let msg = document.getElementById("regMsg");

  if(f=="" || l=="" || e=="" || p=="" || c==""){
    msg.innerHTML = "Please fill all fields";
    return;
  }

  if(p !== c){
    msg.innerHTML = "Passwords do not match";
    return;
  }

  msg.innerHTML = "Account created (demo only)";

});