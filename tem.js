var data = JSON.parse(localStorage.getItem("cvData")) || {};

// TEXT
if (document.getElementById("name")) document.getElementById("name").innerText = data.name || "";
if (document.getElementById("about")) document.getElementById("about").innerText = data.about || "";
if (document.getElementById("city")) document.getElementById("city").innerText = data.city || "";
if (document.getElementById("email")) document.getElementById("email").innerText = data.email || "";
if (document.getElementById("phone")) document.getElementById("phone").innerText = data.phone || "";
if (document.getElementById("linkedin")) document.getElementById("linkedin").innerText = data.linkedin || "";
if (document.getElementById("skills")) document.getElementById("skills").innerText = data.skills || "";
if (document.getElementById("work")) document.getElementById("work").innerText = data.work || "";
if (document.getElementById("education")) document.getElementById("education").innerText = data.education || "";
if (document.getElementById("language")) document.getElementById("language").innerText = data.language || "";

// IMAGE
if (data.image && document.getElementById("profileImg")) {
    document.getElementById("profileImg").src = data.image;
}

// PDF DOWNLOAD
function downloadPDF() {
    var element = document.querySelector(".main");
    var opt = {
        margin: 0,
        filename: 'My_CV.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
}