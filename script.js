function filterProperties() {
    let search = document.getElementById("searchInput").value.toLowerCase().trim();
    let type = document.getElementById("typeFilter").value;
    let count = 0;

    document.querySelectorAll(".card").forEach(card => {
        let match = card.dataset.location.includes(search) &&
            (type === "all" || card.dataset.type === type);

        card.style.display = match ? "block" : "none";
        if (match) count++;
    });

    document.getElementById("noResults").style.display =
        count ? "none" : "block";
}

function toggleFavorite(btn) {
    btn.classList.toggle("active");
    btn.innerHTML = btn.classList.contains("active")
        ? "♥️ Added"
        : "♡ Favourite";
}1