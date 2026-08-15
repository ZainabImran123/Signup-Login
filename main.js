var imageInput = document.getElementById("imgInput");
var previewImg = document.getElementById("previewImg");

window.onload = function () {
  var savedImg = localStorage.getItem("imgData");
  if (savedImg) {
    previewImg.src = savedImg;
    previewImg.style.display = "block";
  }
};

if (imageInput) {
  imageInput.addEventListener("change", function () {
    var file = imageInput.files[0];
    if (file) {
      var reader = new FileReader();
      reader.onload = function (e) {
        previewImg.src = e.target.result;
        previewImg.style.display = "block";
        localStorage.setItem("imgData", e.target.result);
      };
      reader.readAsDataURL(file);
    }
  });
}

function saveData() {
  var fileInput = document.getElementById("imgInput");
  var file = fileInput ? fileInput.files[0] : null;

  var processAndSave = function (imageData) {
    var data = {
      name: document.getElementById("name") ? document.getElementById("name").value : "",
      about: document.getElementById("about") ? document.getElementById("about").value : "",
      city: document.getElementById("city") ? document.getElementById("city").value : "",
      email: document.getElementById("email") ? document.getElementById("email").value : "",
      phone: document.getElementById("phone") ? document.getElementById("phone").value : "",
      linkedin: document.getElementById("pro") ? document.getElementById("pro").value : "",
      skills: document.getElementById("skills") ? document.getElementById("skills").value : "",
      work: document.getElementById("work") ? document.getElementById("work").value : "",
      education: document.getElementById("educ") ? document.getElementById("educ").value : "",
      language: document.getElementById("lang") ? document.getElementById("lang").value : "",
      image: imageData || "",
    };

    localStorage.setItem("cvData", JSON.stringify(data));
    window.location.href = "tem.html";
  };

  if (file) {
    var reader = new FileReader();
    reader.onload = function () {
      processAndSave(reader.result);
    };
    reader.readAsDataURL(file);
  } else {
    // Check if an image is already loaded in preview or localStorage
    var existingImg = previewImg ? previewImg.src : localStorage.getItem("imgData");
    if (existingImg && existingImg !== window.location.href) {
      processAndSave(existingImg);
    } else {
      Swal.fire({
        icon: "warning",
        title: "Image Required",
        text: "Please select an image to continue.",
        customClass: {
          confirmButton: "my-custom-button-class",
        },
      });
    }
  }
}