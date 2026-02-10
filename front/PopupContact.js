function openContactForm() {
    const popup = document.getElementById('contact-popup');
    popup.classList.remove('hidden');
}

function closeContactForm() {
    const popup = document.getElementById('contact-popup');
    popup.classList.add('hidden');
    const form = document.getElementById('contact-form');
    form.reset();

    const errorMessage = document.getElementById('contact-error');
    if (errorMessage) errorMessage.textContent = '';
}

function activateContactForm() {
    const form = document.getElementById('contact-form');
    const cancelButton = document.getElementById('contact-cancel');
    const errorMessage = document.getElementById('contact-error');

    cancelButton.addEventListener('click', closeContactForm);

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (errorMessage) errorMessage.textContent = '';

        const fullName = form.fullName.value.trim();
        const phone = form.phone.value.trim();
        const email = form.email.value.trim();

        const nameValidation = /^[A-Za-z\u0590-\u05FF ]{2,}$/;
        const phoneValidation = /^0\d{1,2}-?\d{6,8}$/;
        const emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!fullName || !phone || !email) {
            if (errorMessage) errorMessage.textContent = 'יש למלא את כל השדות';
            return;
        }

        if (!nameValidation.test(fullName)) {
            if (errorMessage) errorMessage.textContent = 'שם מלא לא תקין';
            return;
        }

        if (!phoneValidation.test(phone)) {
            if (errorMessage) errorMessage.textContent = 'טלפון לא תקין';
            return;
        }

        if (!emailValidation.test(email)) {
            if (errorMessage) errorMessage.textContent = 'אימייל לא תקין';
            return;
        }

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName, phone, email, doctorId: currentDoctorId }),
            });

            if (!response.ok) {
                if (errorMessage) errorMessage.textContent = 'שגיאה בשליחה';
                return;
            }

            if (errorMessage) errorMessage.textContent = 'הטופס נשלח בהצלחה';
            setTimeout(closeContactForm, 1500);
        } catch (err) {
            if (errorMessage) errorMessage.textContent = 'שגיאה בשליחה';
        }
    });
}

