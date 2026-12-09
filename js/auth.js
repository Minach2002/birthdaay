function unlockWebsite() {

    const enteredKey = document.getElementById("secret-key").value;

    const correctKey = "iloveyou";

    if (enteredKey === correctKey) {

        document.getElementById("login-screen").classList.add("hidden");

        document.getElementById("birthday-screen").classList.remove("hidden");

        document.getElementById("birthday-popup").classList.remove("hidden");

        startConfetti();

    } else {

        document.getElementById("error-message").textContent =
            "Oops! That's not the secret key. Try again ♡";

    }

}