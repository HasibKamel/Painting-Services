// Handle the homepage quote form
const homeContactForm = document.getElementById('homeContactForm');
const homeFormError = document.getElementById('homeFormError');

if (homeContactForm && homeFormError) {
    homeContactForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        homeFormError.style.display = 'none';

        const submitButton = homeContactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;

        submitButton.disabled = true;
        submitButton.innerHTML = 'Sending...';

        try {
            const response = await fetch(homeContactForm.action, {
                method: 'POST',
                body: new FormData(homeContactForm),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                window.location.href = 'thank-you.html';
            } else {
                homeFormError.textContent =
                    'Sorry, your request could not be sent. Please check your details and try again.';
                homeFormError.style.display = 'block';
            }
        } catch (error) {
            homeFormError.textContent =
                'A connection error occurred. Please check your internet connection and try again.';
            homeFormError.style.display = 'block';
        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
        }
    });
}