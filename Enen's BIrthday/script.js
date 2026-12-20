const gift = document.getElementById("surpriseBtn");
const instruction = document.getElementById("instruction");
const welcomePage = document.querySelector(".welcome-card");
const menuPage = document.getElementById("menuPage");

// Open the gift and proceed to the menu

gift.addEventListener("click", function () {

    if (gift.classList.contains("opened")) return;

    gift.classList.add("opened");
    gift.setAttribute("aria-expanded", "true");

    instruction.textContent = "Opening your surprise... 💗";

    setTimeout(function () {
        welcomePage.hidden = true;
        menuPage.hidden = false;
    }, 1000);

});

// Open the selected surprise page

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(function (item) {

    item.addEventListener("click", function () {

        const pageId = item.dataset.page;

        menuPage.hidden = true;

        document.getElementById(pageId).hidden = false;

    });

});

// Return to the menu

const backButtons = document.querySelectorAll(".back-btn");

backButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        button.closest(".surprise-panel").hidden = true;

        menuPage.hidden = false;

    });

});
// Interactive photo gallery

const photoViewer = document.getElementById("photoViewer");
const largePhoto = document.getElementById("largePhoto");
const largeCaption = document.getElementById("largeCaption");

document.querySelectorAll(".polaroid").forEach(function (photo) {

    function openPhoto() {
        const image = photo.querySelector("img");
        const caption = photo.querySelector("figcaption");

        largePhoto.src = image.src;
        largePhoto.alt = image.alt;
        largeCaption.textContent = caption.textContent;

        photoViewer.showModal();
    }

    photo.tabIndex = 0;
    photo.setAttribute("role", "button");

    photo.addEventListener("click", openPhoto);

    photo.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPhoto();
        }
    });

});

document.getElementById("closeViewer")
    .addEventListener("click", function () {
        photoViewer.close();
    });
    // Interactive music player

const birthdaySong = document.getElementById("birthdaySong");
const vinylRecord = document.getElementById("vinylRecord");

// Spin the vinyl when the music plays

birthdaySong.addEventListener("play", function () {
    vinylRecord.classList.add("playing");
});

// Stop spinning when paused

birthdaySong.addEventListener("pause", function () {
    vinylRecord.classList.remove("playing");
});

// Stop spinning when the song ends

birthdaySong.addEventListener("ended", function () {
    vinylRecord.classList.remove("playing");
});

// Pause the song when returning to the menu

document.querySelector("#musicPage .back-btn")
    .addEventListener("click", function () {
        birthdaySong.pause();
    });
        
// Birthday cake surprise

const blowCandles = document.getElementById("blowCandles");
const birthdayLetter = document.getElementById("birthdayLetter");

blowCandles.addEventListener("click", function () {

    // Extinguish all candles
    document.querySelectorAll(".flame").forEach(function (flame) {
        flame.classList.add("out");
    });

    // Hide the wish button
    blowCandles.hidden = true;

    // Reveal the birthday letter
    birthdayLetter.hidden = false;

    // Launch confetti
    launchConfetti();

    setTimeout(function () {
        birthdayLetter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 700);

});

// Create falling confetti

function launchConfetti() {

    const colors = [
        "#F4A9CE",
        "#A78BFA",
        "#E9D5FF",
        "#FFD700",
        "#FFB6C1"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti-piece";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        const duration = Math.random() * 3 + 2;

        confetti.style.animationDuration = duration + "s";

        confetti.style.animationDelay =
            Math.random() * 0.8 + "s";

        document.body.appendChild(confetti);

        setTimeout(function () {
            confetti.remove();
        }, 6500);

    }

}
