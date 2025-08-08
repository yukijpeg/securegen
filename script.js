class PasswordGenerator {
    constructor() {
            this.initElements();
            this.bindEvents();
            this.generatePassword();
            this.isPasswordVisible = this.passwordDisplay.type === "text";
            this.updateEyeIcon();
        }
        ["initElements"]() {
            this.passwordDisplay = document.getElementById("passwordDisplay");
            this.lengthSlider = document.getElementById("lengthSlider");
            this.lengthDisplay = document.getElementById("lengthDisplay");
            this.strengthBadge = document.getElementById("strengthBadge");
            this.generateButton = document.getElementById("generateButton");
            this.copyButton = document.getElementById('copyButton');
            this.copyNotification = document.getElementById("copyNotification");
            this.visibilityToggle = document.getElementById("visibilityToggle");
            this.eyeIcon = document.getElementById("eyeIcon");
            this.checkboxes = {
                'uppercase': document.getElementById("includeUppercase"),
                'lowercase': document.getElementById("includeLowercase"),
                'numbers': document.getElementById('includeNumbers'),
                'symbols': document.getElementById("includeSymbols")
            };
        }
        ["bindEvents"]() {
            this.lengthSlider.addEventListener("input", () => this.updateLength());
            this.generateButton.addEventListener("click", () => this.generatePassword());
            this.copyButton.addEventListener('click', () => this.copyPassword());
            this.visibilityToggle.addEventListener("click", () => this.toggleVisibility());
            Object.values(this.checkboxes).forEach(_0x3b86fa => {
                _0x3b86fa.addEventListener("change", () => this.generatePassword());
            });
        }
        ["updateLength"]() {
            const _0x34e418 = parseInt(this.lengthSlider.value);
            this.lengthDisplay.textContent = _0x34e418;
            this.updateStrengthIndicator(_0x34e418);
        }
        ["updateStrengthIndicator"](_0x519f9e) {
            let _0x5a4a96;
            let _0xb917ec;
            if (_0x519f9e < 0xc) {
                _0x5a4a96 = "WEAK";
                _0xb917ec = "strength-weak";
            } else {
                if (_0x519f9e < 0x14) {
                    _0x5a4a96 = "GOOD";
                    _0xb917ec = "strength-medium";
                } else if (_0x519f9e < 0x2d) {
                    _0x5a4a96 = "STRONG";
                    _0xb917ec = 'strength-strong';
                } else {
                    _0x5a4a96 = "VERY STRONG";
                    _0xb917ec = "strength-verystrong";
                }
            }
            this.strengthBadge.textContent = _0x5a4a96;
            this.strengthBadge.className = "px-2 sm:px-3 py-1 rounded-full text-xs font-bold " + _0xb917ec;
        }
        ["generatePassword"]() {
            const _0x33a21c = parseInt(this.lengthSlider.value);
            let _0x801678 = '';
            if (this.checkboxes.uppercase.checked) {
                _0x801678 += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            }
            if (this.checkboxes.lowercase.checked) {
                _0x801678 += "abcdefghijklmnopqrstuvwxyz";
            }
            if (this.checkboxes.numbers.checked) {
                _0x801678 += "0123456789";
            }
            if (this.checkboxes.symbols.checked) {
                _0x801678 += '!@#$%^&*()_+-=[]{}|;:,.<>?';
            }
            if (_0x801678 === '') {
                this.passwordDisplay.value = "Select at least one character type!";
                return;
            }
            let _0x2eab61 = '';
            for (let _0x608339 = 0x0; _0x608339 < _0x33a21c; _0x608339++) {
                _0x2eab61 += _0x801678.charAt(Math.floor(Math.random() * _0x801678.length));
            }
            this.passwordDisplay.value = _0x2eab61;
        }
    async ["copyPassword"]() {
            const _0x239543 = this.passwordDisplay.value;
            if (!_0x239543 || _0x239543 === "Select at least one character type!") {
                return;
            }
            try {
                await navigator.clipboard.writeText(_0x239543);
                this.showCopyNotification();
            } catch (_0x2ccf67) {
                this.passwordDisplay.select();
                document.execCommand("copy");
                this.showCopyNotification();
            }
        }
        ["showCopyNotification"]() {
            this.copyNotification.classList.remove("hidden");
            setTimeout(() => {
                this.copyNotification.classList.add("hidden");
            }, 0x9c4);
        }
        ['updateEyeIcon']() {
            this.eyeIcon.classList.remove("fa-eye", 'fa-eye-slash');
            if (this.isPasswordVisible) {
                this.eyeIcon.classList.add('fa-eye-slash');
            } else {
                this.eyeIcon.classList.add("fa-eye");
            }
        }
        ['toggleVisibility']() {
            this.isPasswordVisible = !this.isPasswordVisible;
            this.passwordDisplay.type = this.isPasswordVisible ? 'text' : "password";
            this.updateEyeIcon();
        }
}
document.addEventListener('DOMContentLoaded', () => {
    new PasswordGenerator();
});