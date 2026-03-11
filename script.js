document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const successModal = document.getElementById('successModal');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const closeModal = document.getElementById('closeModal');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get the name from the input field
        const nameInput = document.getElementById('name');
        const name = nameInput.value.trim();

        // Format the message as requested
        // "You are successfully registered! Welcome [Name]"
        welcomeMessage.innerHTML = `You are successfully registered! Welcome <br><span style="color: #fff; font-weight: 700; font-size: 1.8rem;">${name}</span>`;

        // Show the modal
        successModal.style.display = 'flex';
    });

    closeModal.addEventListener('click', () => {
        successModal.style.display = 'none';
        loginForm.reset();
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.style.display = 'none';
            loginForm.reset();
        }
    });
});
