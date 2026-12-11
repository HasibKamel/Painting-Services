// Submit the contact form through Formspree without leaving this page.
        const contactForm = document.getElementById('contactForm');
        const formSuccess = document.getElementById('formSuccess');
        const formError = document.getElementById('formError');

        if (contactForm && formSuccess && formError) {
            contactForm.addEventListener('submit', async function (event) {
                event.preventDefault();
                formSuccess.style.display = 'none';
                formError.style.display = 'none';

                const submitButton = contactForm.querySelector('button[type="submit"]');
                const originalButtonText = submitButton.innerHTML;
                submitButton.disabled = true;
                submitButton.innerHTML = 'Sending...';

                try {
                    const response = await fetch(contactForm.action, {
                        method: 'POST',
                        body: new FormData(contactForm),
                        headers: { 'Accept': 'application/json' }
                    });

                    if (response.ok) {
                        window.location.href = 'thank-you.html';
                        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        contactForm.reset();
                    } else {
                        formError.textContent = 'Sorry, your message could not be sent. Please check your details and try again.';
                        formError.style.display = 'block';
                    }
                } catch (error) {
                    formError.textContent = 'A connection error occurred. Please check your internet connection and try again.';
                    formError.style.display = 'block';
                } finally {
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonText;
                }
            });
        }





        const backToTop = document.querySelector('.back-to-top');

        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                backToTop.style.display = 'flex';
            } else {
                backToTop.style.display = 'none';
            }
        });

        backToTop.addEventListener('click', function (e) {
            e.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });