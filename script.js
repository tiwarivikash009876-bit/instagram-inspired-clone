const likeBtn = document.getElementById("likeBtn");

likeBtn.addEventListener("click", function() {

    if (likeBtn.textContent === "❤️ Like") {
        likeBtn.textContent = "💖 Liked";
    } else {
        likeBtn.textContent = "❤️ Like";
    }

});
