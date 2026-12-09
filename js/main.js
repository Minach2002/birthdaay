function closeBirthdayPopup() {

    document.getElementById("birthday-popup")
        .classList.add("hidden");

}

function startConfetti() {

    const emojis = ["💚", "♡", "✨", "🎉", "🎊"];

    for (let i = 0; i < 35; i++) {

        const element = document.createElement("div");

        element.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        element.style.position = "fixed";
        element.style.left = Math.random() * 100 + "vw";
        element.style.top = "-30px";
        element.style.fontSize = "22px";
        element.style.zIndex = "2000";
        element.style.pointerEvents = "none";

        document.body.appendChild(element);

        const duration = 3000 + Math.random() * 3000;

        element.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                { transform: `translateY(110vh) rotate(360deg)`, opacity: 0 }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        setTimeout(() => element.remove(), duration);
    }

}

function showSurprise() {

    document.getElementById("love-letter")
        .scrollIntoView({
            behavior: "smooth"
        });

}