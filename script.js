// Typing effect

const textElement = document.getElementById('typing-text');

const texts = ["Front-end Developer", "UI/UX Designer", "Web Designer"];

let textIndex = 0;

let charIndex = 0;

let isDeleting = false;

function type() {

  const currentText = texts[textIndex];

  if (!isDeleting) {

    textElement.textContent = currentText.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex > currentText.length) {

      isDeleting = true;

      setTimeout(type, 1000);

    } else {

      setTimeout(type, 100);

    }

  } else {

    textElement.textContent = currentText.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex < 0) {

      isDeleting = false;

      textIndex = (textIndex + 1) % texts.length;

      setTimeout(type, 500);

    } else {

      setTimeout(type, 50);

    }

  }

}

document.addEventListener('DOMContentLoaded', () => {

  if (textElement) {

    type();

  }

});