
// ======================================
// 1. CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Prevent actual form submission
        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const course = document.getElementById("course").value;
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        // Check empty fields
        if (!name || !email || !phone || !course || !message) {

            formMessage.textContent = "Please fill in all the fields.";
            formMessage.style.color = "red";

            return;
        }

        // Check phone number
        const phonePattern = /^[0-9]{10}$/;

        if (!phonePattern.test(phone)) {

            formMessage.textContent = "Please enter a valid 10-digit phone number.";
            formMessage.style.color = "red";

            return;
        }

        // Check email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent = "Please enter a valid email address.";
            formMessage.style.color = "red";

            return;
        }

        // Display success message
        formMessage.textContent =
            "Thank you, " + name +
            "! Your enquiry has been submitted successfully.";

        formMessage.style.color = "green";

        // Clear the form
        contactForm.reset();

    });

}


// ======================================
// 2. AUTOMATIC COURSE SELECTION
// ======================================

const courseDropdown = document.getElementById("course");

if (courseDropdown) {

    // Read the selected course from the URL
    const urlParameters = new URLSearchParams(window.location.search);

    const selectedCourse = urlParameters.get("course");

    // Automatically select the course
    if (selectedCourse) {

        const availableCourses = Array.from(courseDropdown.options)
            .map(option => option.value);

        if (availableCourses.includes(selectedCourse)) {
            courseDropdown.value = selectedCourse;
        }

    }

}


// ======================================
// 3. WEBSITE NAVIGATION
// ======================================

console.log("DrivePro Website Loaded Successfully!");
