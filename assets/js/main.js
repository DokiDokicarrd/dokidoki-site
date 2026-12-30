const messages = {
    sayori: "Ehehe~! I'm so happy you came to visit! ♡",
    natsuki: "Hmph! Don't just stand there. Have a cupcake! ♡",
    yuri: "I... I hope you find something interesting to read here.",
    monika: "I'm so glad you're here, Player. ♡"
};

document.querySelectorAll(".girl").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.girl;
        document.getElementById("girl-message").textContent = messages[name];
    });
});

let secretClicks = 0;

document.getElementById("secret-button").addEventListener("click", () => {
    secretClicks++;

    const message = document.getElementById("secret-message");

    if (secretClicks === 1) {
        message.textContent = "There's nothing strange here. ♡";
    } else if (secretClicks === 2) {
        message.textContent = "Are you sure you want to keep looking?";
    } else if (secretClicks === 3) {
        message.textContent = "I hope you're having a wonderful time, Player.";
    } else {
        message.textContent = "Just Monika. Just Monika. Just Monika.";
        document.body.classList.add("glitch");
    }
});
