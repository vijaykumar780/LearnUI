function onFormSubmit(event) {
  //event.preventDefault(); // Prevents the default form submission (page reload)
  let uname = document.getElementById("username").value;
  let ped = document.getElementById("password").value;
  //alert(`user: ${uname}, pwd: ${pwd}`);
  console.log(uname);
  console.log(ped);
}

// Attach the function to the form's submit event
document.getElementById('loginForm').addEventListener('submit', onFormSubmit);
