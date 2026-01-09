// Secure Password Generator using cryptographically secure randomness

const passwordInput = document.getElementById('password');
const copyBtn = document.getElementById('copy-btn');
const lengthInput = document.getElementById('length');
const lengthValue = document.getElementById('length-value');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');
const generateBtn = document.getElementById('generate-btn');

// Character sets (excluding ambiguous characters)
const uppercaseChars = 'ABCDEFGHJKMNPQRSTUVWXYZ'; // Excluded: I, L, O
const lowercaseChars = 'abcdefghjkmnpqrstuvwxyz'; // Excluded: i, l, o
const numberChars = '23456789'; // Excluded: 0, 1
const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/`~'; // Kept as is, but ensure no ambiguous

// Generate cryptographically secure random number
function secureRandom(max) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return array[0] % max;
}

// Generate password
function generatePassword() {
    let chars = '';
    if (uppercaseCheckbox.checked) chars += uppercaseChars;
    if (lowercaseCheckbox.checked) chars += lowercaseChars;
    if (numbersCheckbox.checked) chars += numberChars;
    if (symbolsCheckbox.checked) chars += symbolChars;

    if (chars === '') {
        alert('Please select at least one character type.');
        return;
    }

    const length = parseInt(lengthInput.value);
    let password = '';
    for (let i = 0; i < length; i++) {
        const randIndex = secureRandom(chars.length);
        password += chars[randIndex];
    }

    passwordInput.value = password;
    updateStrengthMeter(password);
}

// Calculate password entropy and update strength meter
function updateStrengthMeter(password) {
    const length = password.length;
    let charsetSize = 0;
    if (uppercaseCheckbox.checked) charsetSize += uppercaseChars.length;
    if (lowercaseCheckbox.checked) charsetSize += lowercaseChars.length;
    if (numbersCheckbox.checked) charsetSize += numberChars.length;
    if (symbolsCheckbox.checked) charsetSize += symbolChars.length;

    const entropy = length * Math.log2(charsetSize);
    const strength = Math.min(entropy / 128, 1); // Normalize to 0-1, assuming 128 bits as "very strong"

    strengthBar.style.width = `${strength * 100}%`;

    if (strength < 0.3) {
        strengthBar.style.backgroundColor = '#ff4d4d';
        strengthText.textContent = 'Weak';
    } else if (strength < 0.6) {
        strengthBar.style.backgroundColor = '#ffa500';
        strengthText.textContent = 'Medium';
    } else if (strength < 0.8) {
        strengthBar.style.backgroundColor = '#ffff00';
        strengthText.textContent = 'Strong';
    } else {
        strengthBar.style.backgroundColor = '#00ff00';
        strengthText.textContent = 'Very Strong';
    }
}

// Copy to clipboard
async function copyToClipboard() {
    try {
        await navigator.clipboard.writeText(passwordInput.value);
        copyBtn.textContent = 'Copied!';
        copyBtn.style.backgroundColor = '#4CAF50';
        setTimeout(() => {
            copyBtn.textContent = 'Copy';
            copyBtn.style.backgroundColor = '';
        }, 2000);
    } catch (err) {
        console.error('Failed to copy: ', err);
        alert('Failed to copy password to clipboard.');
    }
}

// Event listeners
lengthInput.addEventListener('input', () => {
    lengthValue.textContent = lengthInput.value;
    if (passwordInput.value) generatePassword();
});

[uppercaseCheckbox, lowercaseCheckbox, numbersCheckbox, symbolsCheckbox].forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        if (passwordInput.value) generatePassword();
    });
});

generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Generate initial password
generatePassword();








