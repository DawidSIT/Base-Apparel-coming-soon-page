const emailInput = document.querySelector('input[type="email"]');
const errorMessage = document.querySelector('.error-message');
const overlayText = document.querySelector('.overlay-text');
const button = document.querySelector('button');
const validateEmail = () => {
    if(!emailInput.value.includes('@'))
    {
        errorMessage.classList.remove('display')
        overlayText.classList.remove('display')
    }
}
button.addEventListener('click', validateEmail)