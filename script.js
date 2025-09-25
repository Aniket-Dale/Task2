function validateLogin() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "" || pass === "") {
    alert("⚠ All fields are required!");
    return false;
  } else if (pass.length < 6) {
    alert("⚠ Password must be at least 6 characters long!");
    return false;
  } else {
    alert("✅ Login Successful! Welcome to Driving School Portal.");
    return true;
  }
}
