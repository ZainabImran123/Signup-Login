var data = JSON.parse(localStorage.getItem("cvData"));

// TEXT
document.getElementById("name").innerText = data.name;
document.getElementById("about").innerText = data.about;
document.getElementById("city").innerText = data.city;
document.getElementById("email").innerText = data.email;
document.getElementById("phone").innerText = data.phone;
document.getElementById("linkedin").innerText = data.linkedin;
document.getElementById("skills").innerText = data.skills;
document.getElementById("work").innerText = data.work;
document.getElementById("education").innerText = data.education;
document.getElementById("language").innerText = data.language;


var data = JSON.parse(localStorage.getItem("cvData"));

if(data.image){
    document.getElementById("profileImg").src = data.image;
}
