document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting immediately

    // Get values from the form
    const name = document.getElementById('name').value.trim();
    const password = document.getElementById('password').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const sex = document.querySelector('input[name="sex"]:checked');
    const day = document.getElementById('day').value;
    const month = document.getElementById('month').value;
    const year = document.getElementById('year').value;
    const languages = Array.from(document.querySelectorAll('input[name="languages"]:checked')).map(el => el.value);
    const address = document.getElementById('address').value.trim();

    // Basic form validation
    if (!name || !password || !email || !phone || !sex || !day || !month || !year || languages.length === 0 || !address) {
        alert('Please fill out all the fields.');
        return;
    }

    // Name validation (should contain only alphabets and at least 6 characters)
    const nameRegex = /^[A-Za-z]{6,}$/;
    if (!nameRegex.test(name)) {
        alert('Name should contain only alphabets and be at least 6 characters long.');
        return;
    }

    // Password validation (should be at least 6 characters long)
    if (password.length < 6) {
        alert('Password should be at least 6 characters long.');
        return;
    }

    // Email validation (standard pattern for email format)
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address (e.g., name@domain.com).');
        return;
    }

    // Phone number validation (must be 10 digits)
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
        alert('Please enter a valid 10-digit phone number.');
        return;
    }

    // If validation passes, show the collected data (can be sent to a server in a real scenario)
    alert(`Registration Successful!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nSex: ${sex.value}\nDate of Birth: ${day} ${month} ${year}\nLanguages Known: ${languages.join(', ')}\nAddress: ${address}`);
});
