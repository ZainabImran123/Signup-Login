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

    if (!element) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "CV container not found!",
            customClass: {
                confirmButton: "my-custom-button-class",
            },
        });
        return;
    }

    // Show loading spinner
    Swal.fire({
        title: "Generating PDF...",
        text: "Please wait while your CV is downloading.",
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        },
    });

    var opt = {
        margin: 0,
        filename: (data.name ? data.name.replace(/\s+/g, "_") : "My") + "_CV.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => {
            Swal.fire({
                icon: "success",
                title: "Downloaded! 🎉",
                text: "Your CV has been saved successfully.",
                timer: 2000,
                showConfirmButton: false,
            });
        })
        .catch((err) => {
            console.error(err);
            Swal.fire({
                icon: "error",
                title: "Download Failed",
                text: "Something went wrong while generating the PDF.",
                customClass: {
                    confirmButton: "my-custom-button-class",
                },
            });
        });
}