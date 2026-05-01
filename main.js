
var imageInput = document.getElementById("imgInput");
var previewImg = document.getElementById("previewImg");

window.onload = function () {
  var savedImg = localStorage.getItem("imgData");
  if (savedImg) {
    previewImg.src = savedImg;
    previewImg.style.display = "block";
  }
};

imageInput.addEventListener("change", function () {
  var file = imageInput.files[0];
  if (file) {
    var reader = new FileReader();
    console.log(reader);
    reader.onload = function (e) {
      // console.log("event",e.target.result);
      previewImg.src = e.target.result;
      previewImg.style.display = "block";
      localStorage.setItem("imgData", e.target.result);
    };
  }
  reader.readAsDataURL(file);
});
reader.readAsDataURL(file);



function saveData() {

    var file = document.getElementById("imgInput").files[0];

    var reader = new FileReader();

    reader.onload = function () {

        var data = {
            name: document.getElementById("name").value,
            about: document.getElementById("about").value,
            city: document.getElementById("city").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            linkedin: document.getElementById("pro").value,
            skills: document.getElementById("skills").value,
            work: document.getElementById("work").value,
            education: document.getElementById("educ").value,
            language: document.getElementById("lang").value,
            image: reader.result   // ✅ IMPORTANT
        };

        localStorage.setItem("cvData", JSON.stringify(data));
        window.location.href = "tem.html";
    };

    if(file){
        reader.readAsDataURL(file); // ✅ convert image
    } else {
        alert("Please select image");
    }
}



// function showData(event) {
//   event.preventDefault();

//   let name = document.getElementById("name").value;
//   let email = document.getElementById("email").value;
//   let password = document.getElementById("password").value;

//   document.getElementById("result").innerHTML =
//     "Name: " + name + "<br>" +
//     "Email: " + email + "<br>" +
//     "Password: " + password;
// }

// function showData(event) {
//     event.preventDefault(); 

//     var name = document.getElementById("name").value;
//     var city = document.getElementById("city").value;
//     var email = document.getElementById("email").value;
//     var phone = document.getElementById("phone").value;
//     var skills = document.getElementById("skills").value;
//     var workExperience = document.getElementById("work").value;
//     var education = document.getElementById("educ").value;
//     var language = document.getElementById("lang").value;
//     var about = document.getElementById("about").value;

//     document.querySelector(".form").style.display = "none";

// const resultContainer = document.getElementById("result");


// resultContainer.innerHTML = `
// <div background-color="#fff": style="font-family: sans-serif; max-width: 500px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; box-shadow: 2px 2px 10px #eee;">
//     <h2 style="color: #333; text-align: center; border-bottom: 2px solid #007bff; padding-bottom: 10px;">Submitted Data</h2>
//     <p style="line-height: 1.6; color: #555;"><strong>Name:</strong> ${name}</p>
//     <p style="line-height: 1.6; color: #555;"><strong>About:</strong> ${about}</p>
//     <p style="line-height: 1.6; color: #555;"><strong>City:</strong> ${city}</p>
//     <p style="line-height: 1.6; color: #555;"><strong>Email:</strong> ${email}</p>
//     <p style="line-height: 1.6; color: #555;"><strong>Phone:</strong> ${phone}</p>
//     <p style="line-height: 1.6; color: #555;"><strong>Linkedin Profile:</strong> ${pro}</p>
//     <p style="line-height: 1.6; color: #555;"><strong>Skills:</strong> ${skills}</p>
//     <p style="line-height: 1.6; color: #555;"><strong>Work Experience:</strong> ${work}</p>
//     <p style="line-height: 1.6; color: #555;"><strong>Education:</strong> ${educ}</p>
//     <p style="line-height: 1.6; color: #555;"><strong>Language:</strong> ${lang}</p>
// </div>
// 

    // document.getElementById("result").innerHTML = `
    //     <h2>Submitted Data</h2>
    //     <p><strong>Name:</strong> ${name}</p>
    //     <p><strong>City:</strong> ${city}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Phone:</strong> ${phone}</p>
    //     <p><strong>Skills:</strong> ${skills}</p>
    //     <p><strong>Work Experience:</strong> ${work}</p>
    //     <p><strong>Education:</strong> ${educ}</p>
    //     <p><strong>Language:</strong> ${lang}</p>
    //     <p><strong>About:</strong> ${about}</p>
    // `;


