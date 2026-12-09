<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>His Little Space 💚</title>

    <link rel="stylesheet" href="css/style.css">
</head>

<body>

    <!-- Password Screen -->
    <section id="login-screen">

        <div class="login-card">

            <div class="heart">♡</div>

            <h1>A Little Surprise</h1>

            <p>Someone has made a little world just for you.</p>

            <input
                type="password"
                id="secret-key"
                placeholder="Enter your secret key"
            >

            <button onclick="unlockWebsite()">Unlock My Surprise</button>

            <p id="error-message"></p>

        </div>

    </section>

    <!-- Birthday Website -->
    <main id="birthday-screen" class="hidden">

        <header>
            <h1>HAPPY BIRTHDAY</h1>
        </header>

        <section class="hero">

            <div class="hero-content">

                <h2>A little world, just for you.</h2>

                <p>Because someone deserves all the happiness.</p>

                <button onclick="showSurprise()">
                    Enter My Little World ♡
                </button>

            </div>

        </section>

        <div id="celebration-message" class="hidden">
            Happy Birthday! 🎂💚
        </div>

    </main>

    <script src="js/auth.js"></script>
    <script src="js/main.js"></script>

</body>
</html>