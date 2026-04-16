function showSignup() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("signupForm").classList.remove("hidden");
  document.getElementById("formTitle").innerText = "Sign Up";
}

function showLogin() {
  document.getElementById("signupForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("formTitle").innerText = "Login";
}

function signup() {
  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;

  if (name === "" || email === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  let user = {
    name: name,
    email: email,
    password: password
  };

  localStorage.setItem(email, JSON.stringify(user));
  alert("Signup successful!");
  showLogin();
}

function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let storedUser = localStorage.getItem(email);

  if (storedUser === null) {
    alert("User not found");
    return;
  }

  let user = JSON.parse(storedUser);

  if (user.password === password) {
    alert("Login successful! Welcome " + user.name);
  } else {
    alert("Incorrect password");
  }
}