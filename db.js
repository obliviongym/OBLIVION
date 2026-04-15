<script>
    const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const age = document.getElementById('age').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !phone || !email || !message) {
            alert("Please fill in all required fields (*).");
            return;
        }
        
        // Prepare data
        const formData = { name, age, phone, email, message };
        
        // Your Google Apps Script Web App URL (replace with your actual URL)
        const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";
        
        try {
            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",  // required for cross-origin to Google
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
            
            // With mode: "no-cors" we can't read the response, but the request still works.
            // Show success message optimistically.
            alert(`✅ Thank you ${name}!\n\nYour message has been sent. We'll contact you within 24 hours.`);
            contactForm.reset();
        } catch (error) {
            console.error("Error:", error);
            alert("There was a problem sending your message. Please try again or contact us directly by phone.");
        }
    });
}
</script>