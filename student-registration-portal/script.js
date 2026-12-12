// Small interactions for the Greenleaf student portal.

const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');

if (passwordInput && togglePassword) {
    togglePassword.addEventListener('click', function () {
        const passwordIsHidden = passwordInput.type === 'password';
        passwordInput.type = passwordIsHidden ? 'text' : 'password';
        togglePassword.textContent = passwordIsHidden ? 'Hide' : 'Show';
    });
}

const photoInput = document.getElementById('photo');
const photoPreview = document.getElementById('photoPreview');

if (photoInput && photoPreview) {
    photoInput.addEventListener('change', function () {
        const selectedPhoto = photoInput.files[0];
        photoPreview.innerHTML = '';

        if (!selectedPhoto) {
            photoPreview.textContent = 'Your photo preview will appear here.';
            return;
        }

        if (!selectedPhoto.type.startsWith('image/')) {
            photoPreview.textContent = 'Please choose an image file.';
            photoInput.value = '';
            return;
        }

        const image = document.createElement('img');
        image.src = URL.createObjectURL(selectedPhoto);
        image.alt = 'Selected student photo preview';
        photoPreview.appendChild(image);
    });
}

const registrationForm = document.getElementById('registrationForm');

if (registrationForm) {
    registrationForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const password = document.getElementById('password').value;
        const course = document.getElementById('course').value;
        const formMessage = document.getElementById('formMessage');

        formMessage.className = 'form-message';

        if (!fullName || !email || !phone || !password || !course) {
            showMessage(formMessage, 'Please complete all required fields.', 'error');
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            showMessage(formMessage, 'Please enter a valid email address.', 'error');
            return;
        }

        if (password.length < 6) {
            showMessage(formMessage, 'Your password must contain at least 6 characters.', 'error');
            return;
        }

        showMessage(formMessage, 'Thank you, ' + fullName + '! Your registration form is complete.', 'success');
        registrationForm.reset();
        if (passwordInput && togglePassword) {
            passwordInput.type = 'password';
            togglePassword.textContent = 'Show';
        }
        if (photoPreview) {
            photoPreview.textContent = 'Your photo preview will appear here.';
        }
    });
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('message').value.trim();
        const contactMessage = document.getElementById('contactMessage');

        if (!name || !email || !message) {
            showMessage(contactMessage, 'Please fill in your name, email and message.', 'error');
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            showMessage(contactMessage, 'Please enter a valid email address.', 'error');
            return;
        }

        showMessage(contactMessage, 'Thanks, ' + name + '! Your message is ready. (Demo only — it has not been sent.)', 'success');
        contactForm.reset();
    });
}

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = 'form-message ' + type;
}
