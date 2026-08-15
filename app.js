function showLogin() {
  document.getElementById("signupForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
}

function showSignup() {
  document.getElementById("signupForm").classList.remove("hidden");
  document.getElementById("loginForm").classList.add("hidden");
}

function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) {
    Swal.fire({
      icon: "warning",
      title: "Missing Fields",
      text: "Please fill all fields",
      customClass: {
        confirmButton: "my-custom-button-class",
      },
    });
    return;
  }

  const user = { name, email, password };
  localStorage.setItem("user", JSON.stringify(user));

  Swal.fire({
    icon: "success",
    title: "Signup Successful 🎉",
    text: "Now login to continue",
    customClass: {
      confirmButton: "my-custom-button-class",
    },
  });

  showLogin();
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    Swal.fire({
      icon: "error",
      title: "No User Found",
      text: "Please sign up first",
      customClass: {
        confirmButton: "my-custom-button-class",
      },
    });
    return;
  }

  if (email === storedUser.email && password === storedUser.password) {
    Swal.fire({
      icon: "success",
      title: "Login Successful ✅",
      text: "Welcome back!",
      customClass: {
        confirmButton: "my-custom-button-class",
      },
    }).then(() => {
      window.location.href = "cv.html";
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Invalid Credentials",
      text: "Email or password is incorrect",
      customClass: {
        confirmButton: "my-custom-button-class",
      },
    });
  }
}