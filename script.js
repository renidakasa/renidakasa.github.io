document.addEventListener("DOMContentLoaded", function () {

    const message = "Hello, I'm Renida Kasa.";
    const typingElement = document.getElementById("typing-text");

    let index = 0;

    function typeText() {
        if (index < message.length) {
            typingElement.textContent += message.charAt(index);
            index++;
            setTimeout(typeText, 90);
        }
    }

    if (typingElement) {
        typeText();
    }

});