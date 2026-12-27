let openedStars = 0;
let lastStarOpened = false;

function startStory() {
    document.getElementById("welcome").hidden = true;
    document.getElementById("storyScreen").hidden = false;
}

const stars = document.querySelectorAll(".star");

stars.forEach(function(star) {
    star.addEventListener("click", function() {

        if (!star.classList.contains("opened")) {
            star.classList.add("opened");
            openedStars++;
        }

        document.getElementById("messageText").textContent =
            star.dataset.message;

        document.getElementById("messageBox").hidden = false;

        document.getElementById("progress").textContent =
            openedStars + " /22 نجمة نورت";

        lastStarOpened = openedStars === 19;
    });
});

function closeMessage() {
    document.getElementById("messageBox").hidden = true;

    if (lastStarOpened) {
        document.getElementById("finalMessage").hidden = false;
    }
}
document.getElementById("welcome").hidden = true;

function checkPassword() {
    const password = document.getElementById("passwordInput").value;

    if (password === "بحبك") {
        document.getElementById("passwordScreen").hidden = true;
        document.getElementById("welcome").hidden = false;
    } else {
        document.getElementById("passwordError").hidden = false;
    }
}