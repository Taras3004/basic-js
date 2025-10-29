document.addEventListener('DOMContentLoaded', () => {

    const b2 = document.getElementById('b2');
    const b4 = document.getElementById('b4');
    const b5 = document.getElementById('b5');
    const blockX = document.getElementById('x');
    const allBlocks = document.querySelectorAll('.roundBorder');
    const formsContainer = document.getElementById('lab-tasks-container');

    // ЗАВДАННЯ 1
    function task1_swapContent() {
        if (b2 && b5) {
            const b2Content = b2.innerHTML;
            const b5Content = b5.innerHTML;
            b2.innerHTML = b5Content;
            b5.innerHTML = b2Content;
        }
    }
    task1_swapContent();

    // ЗАВДАННЯ 2
    function task2_pentagonArea() {
        const sideLength = 10;
        const area = (5 * Math.pow(sideLength, 2)) / (4 * Math.tan(Math.PI / 5));

        const resultElement = document.createElement('div');
        resultElement.innerHTML = `
            <a>Площа правильного п'ятикутника зі стороною <strong>${sideLength}</strong>: <strong>${area.toFixed(2)}</strong></a>`;
        formsContainer.appendChild(resultElement);
    }
    task2_pentagonArea();

    // ЗАВДАННЯ 3
    function setCookie(name, value, days) {
        let expires = "";
        if (days) {
            let date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "") + expires + "; path=/; sameSite=Lax";
    }

    function getCookie(name) {
        let nameEQ = name + "=";
        let ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }

    function deleteCookie(name) {
        document.cookie = name + '=; Max-Age=-99999999; path=/';
    }

    function task3_reverseNumber() {
        const cookieName = 'reversedNumber';

        const formContainer = document.getElementById('formContainer');
        const reverseForm = document.getElementById('reverseForm');
        const numberInput = document.getElementById('numberInput');

        if (!formContainer || !reverseForm || !numberInput) {
            console.error('Елементи для Завдання 3 (formContainer, reverseForm, numberInput) не знайдені в HTML!');
            return;
        }

        const savedValue = getCookie(cookieName);

        if (savedValue) {
            formContainer.style.display = 'none';

            setTimeout(() => {
                alert(
                    'Збережена інформація з cookies: ' + savedValue + '\n\n' +
                    'Після натискання "ОК" ці дані будуть видалені.'
                );

                deleteCookie(cookieName);
                alert(
                    'Cookies видалено.\n\n' +
                    'Натисніть "ОК", щоб перезавантажити сторінку.'
                );
                window.location.reload();
            }, 100);

        } else {
            formContainer.style.display = 'block';

            reverseForm.addEventListener('submit', (event) => {
                event.preventDefault();

                const originalNumber = numberInput.value;

                if (!originalNumber || originalNumber < 1) {
                    alert('Будь ласка, введіть натуральне число (більше 0).');
                    return;
                }

                const reversedValue = String(originalNumber).split('').reverse().join('');

                alert('Перевернуте число: ' + reversedValue);
                setCookie(cookieName, reversedValue, 1);
                numberInput.value = '';

                alert('Число збережено в cookies. Оновіть сторінку, щоб побачити ефект.');
            });
        }
    }
    task3_reverseNumber();

    // ЗАВДАННЯ 4
    function task4_borderColor() {
        const formHTML = `
            <div class="form-section">
                <h4>Завдання 4: Колір рамок</h4>
                <label for="borderColorInput">Оберіть колір для всіх рамок:</label>
                <input type="color" id="borderColorInput" value="#000000">
                <button id="borderColorButton">Застосувати</button>
            </div>
        `;

        const fragment = document.createRange().createContextualFragment(formHTML);

        const colorInput = fragment.getElementById('borderColorInput');
        const colorButton = fragment.getElementById('borderColorButton');

        const applyColor = (color) => {
            allBlocks.forEach(block => {
                block.style.borderColor = color;
            });
        };

        const savedColor = localStorage.getItem('borderColor');
        if (savedColor) {
            applyColor(savedColor);
            colorInput.value = savedColor;
        }

        colorButton.addEventListener('click', () => {
            const newColor = colorInput.value;
            applyColor(newColor);
            localStorage.setItem('borderColor', newColor);
        });

        formsContainer.appendChild(fragment);
    }
    task4_borderColor();

    // ЗАВДАННЯ 5:
    function task5_cssInjector() {
        const formHTML = `
            <div id="cssInjectorForm" class="form-section" style="display:none;">
                <h4>Завдання 5: CSS Інжектор (для блоків #b1-#b7)</h4>
                <label for="cssSelector">Селектор (напр. #b1):</label>
                <input type="text" id="cssSelector" placeholder="#b1">
                
                <label for="cssProperty">CSS Властивість (напр. backgroundColor):</label>
                <input type="text" id="cssProperty" placeholder="backgroundColor">
                
                <label for="cssValue">Значення (напр. red):</label>
                <input type="text" id="cssValue" placeholder="red">
                
                <button id="cssApplyButton">1. Застосувати і Зберегти</button>
                <button id="cssClearButton" class="danger">2. Видалити всі</button>
            </div>
        `;
        formsContainer.appendChild(document.createRange().createContextualFragment(formHTML));

        const cssInjectorForm = document.getElementById('cssInjectorForm');

        blockX.addEventListener('click', () => {
            cssInjectorForm.style.display = (cssInjectorForm.style.display === 'none') ? 'block' : 'none';
        });

        const applySavedStyles = () => {
            const styles = JSON.parse(localStorage.getItem('customStyles') || '{}');
            for (const selector in styles) {
                const element = document.querySelector(selector);
                if (element) {
                    for (const prop in styles[selector]) {
                        element.style[prop] = styles[selector][prop];
                    }
                }
            }
        };

        document.getElementById('cssApplyButton').addEventListener('click', () => {
            const selector = document.getElementById('cssSelector').value;
            const property = document.getElementById('cssProperty').value;
            const value = document.getElementById('cssValue').value;

            const element = document.querySelector(selector);
            if (element && property && value) {
                element.style[property] = value;

                const styles = JSON.parse(localStorage.getItem('customStyles') || '{}');
                if (!styles[selector]) {
                    styles[selector] = {};
                }
                styles[selector][property] = value;
                localStorage.setItem('customStyles', JSON.stringify(styles));
            } else {
                alert('Будь ласка, заповніть всі поля коректно.');
            }
        });

        document.getElementById('cssClearButton').addEventListener('click', () => {
            const styles = JSON.parse(localStorage.getItem('customStyles') || '{}');

            for (const selector in styles) {
                const element = document.querySelector(selector);
                if (element) {
                    for (const prop in styles[selector]) {
                        element.style[prop] = '';
                    }
                }
            }
            localStorage.removeItem('customStyles');
            alert('Всі збережені CSS-інструкції видалено.');
        });

        applySavedStyles();
    }
    task5_cssInjector();

});