const giftMessages = {
    1: "Just a little reminder that someone out there loves you more than words can explain. And that someone is me. ❤️",

    2: "With you, I don't have to pretend to be someone else. I can be completely myself. You are my comfort, my safe place and my favourite person. ❤️",

    3: "Remember the AirPods, the bouquet of chocolates and that beautiful dream cake you gave me? You made me feel so special. I hope I can make you feel just as special. ❤️",

    4: "I promise to keep choosing you, to grow with you, to understand you better and to create countless beautiful memories together. ❤️",

    5: "If I could ask Allah for one thing today, it would be to keep you happy, healthy and successful. May all your dreams come true. I love you endlessly. ❤️"
};

const openedGifts = new Set();

function openGift(giftNumber) {

    // Remember that the gift has been opened
    openedGifts.add(giftNumber);

    // Display the selected gift's message
    const messageBox = document.getElementById("gift-message");
    const messageText = document.getElementById("gift-text");

    messageText.textContent = giftMessages[giftNumber];

    messageBox.classList.remove("hidden");

    // Mark the selected gift as opened
    const giftBoxes = document.querySelectorAll(".gift-box");
    const selectedGift = giftBoxes[giftNumber - 1];

    selectedGift.querySelector(".gift-emoji").textContent = "💝";
    selectedGift.querySelector("span:last-child").textContent = "Opened!";

    // Show final surprise when all gifts are opened
    if (openedGifts.size === 5) {
        document.getElementById("final-surprise").classList.remove("hidden");
    }
}

// LOVE METER GAME

let lovePercentage = 0;

const loveMessages = [
    { percent: 10, message: "Just getting started! ❤️" },
    { percent: 25, message: "You're becoming my favourite person! 💗" },
    { percent: 50, message: "Halfway? My love is much bigger! 🥰" },
    { percent: 75, message: "You're stuck with me forever! 😂❤️" },
    { percent: 100, message: "Maximum love reached! ❤️" },
    { percent: 200, message: "Wait... my love is overflowing! 💕" },
    { percent: 500, message: "ERROR: Too much love to calculate! 😂" },
    { percent: 1000, message: "Even infinity isn't enough! ❤️" }
];

function increaseLove() {

    lovePercentage += 25;

    // Update percentage
    document.getElementById("love-percentage").textContent =
        lovePercentage + "%";

    // Update message
    let currentMessage = loveMessages[0].message;

    for (let item of loveMessages) {
        if (lovePercentage >= item.percent) {
            currentMessage = item.message;
        }
    }

    document.getElementById("love-message").textContent =
        currentMessage;

    // Make the heart emoji grow
    const heart = document.querySelector(".heart");

    const heartSize = 1 + (lovePercentage / 100);

    heart.style.transform = `scale(${heartSize})`;

    // Heart animation
    heart.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.25)" },
            { transform: "scale(1)" }
        ],
        {
            duration: 400,
            easing: "ease-in-out"
        }
    );

    // Update button
    if (lovePercentage >= 1000) {
        document.getElementById("love-button").textContent =
            "My love has no limits! ❤️";
    }
}