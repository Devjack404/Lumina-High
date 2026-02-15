/**
 * Contact Configuration for Lumina High
 * Handles form validation and submission simulation
 */

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
});

/**
 * Handles the contact form submission
 * @param {Event} e 
 */
function handleFormSubmit(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Simple Validation
    if (!name || !email || !subject || !message) {
        alert("Mohon lengkapi semua semua kolom yang tersedia.");
        return;
    }

    if (!isValidEmail(email)) {
        alert("Mohon masukkan alamat email yang valid.");
        return;
    }

    // Simulation of success state
    // In a real app, this would be an API call
    alert(`Pesan berhasil dikirim!\n\nTerima kasih, ${name}. Kami akan segera menghubungi Anda melalui ${email}.`);

    // Reset inputs
    document.getElementById('contactForm').reset();
}

/**
 * Validates email format using regex
 * @param {string} email 
 * @returns {boolean}
 */
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
