const text = "Hello, I'm Renida Kasa.";
const typingElement = document.getElementById("typing-text");

let index = 0;

function typeText() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 90);
    }
}

typeText();