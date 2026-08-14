document.addEventListener("DOMContentLoaded", () => {
    // Load data from localStorage or use fallback preview data
    const cvData = JSON.parse(localStorage.getItem("userCVData")) || {
        profileImg: "https://via.placeholder.com/150",
        name: "mohammad imran",
        title: "Professional Title",
        phone: "+923213885655",
        email: "zainab9405176@gmail.com",
        city: "Karachi, Pakistan",
        education: "sazs",
        skills: "HTML, CSS, JavaScript",
        language: "English",
        about: "d cxd",
        work: "2d",
        linkedin: "linkedin.com/in/mohammadimran"
    };

    const setElementText = (id, value) => {
        const el = document.getElementById(id);
        if (el) {
            if (value && value.includes("\n")) {
                el.innerHTML = value.replace(/\n/g, "<br>");
            } else {
                el.textContent = value || "";
            }
        }
    };

    setElementText("name", cvData.name);
    setElementText("title", cvData.title);
    setElementText("phone", cvData.phone);
    setElementText("email", cvData.email);
    setElementText("city", cvData.city);
    setElementText("education", cvData.education);
    setElementText("skills", cvData.skills);
    setElementText("language", cvData.language);
    setElementText("about", cvData.about);
    setElementText("work", cvData.work);
    setElementText("linkedin", cvData.linkedin);

    const imgEl = document.getElementById("profileImg");
    if (imgEl && cvData.profileImg) {
        imgEl.src = cvData.profileImg;
    }
});

// Function to download the CV directly as My_CV.pdf
function downloadPDF() {
    const element = document.querySelector(".main");
    const options = {
        margin: 0,
        filename: 'My_CV.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(options).from(element).save();
}