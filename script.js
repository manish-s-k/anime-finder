const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const animeContainer = document.getElementById("animeContainer");
const status = document.getElementById("status");

const animeModal = document.getElementById("animeModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");


// =========================
// Search Anime
// =========================

async function searchAnime() {

    const query = searchInput.value.trim();

    if (!query) {
        status.textContent = "Please enter an anime name.";
        return;
    }

    status.textContent = "Searching...";
    animeContainer.innerHTML = "";

    try {

        const url =
            `https://kitsu.io/api/edge/anime?filter[text]=${encodeURIComponent(query)}&page[limit]=12`;

        const response = await fetch(url, {
            headers: {
                "Accept": "application/vnd.api+json"
            }
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const result = await response.json();

        displayAnime(result.data);

    } catch (error) {

        console.error(error);

        status.textContent =
            "Could not load anime. Please try again.";
    }
}


// =========================
// Display Anime Cards
// =========================

function displayAnime(animeList) {

    animeContainer.innerHTML = "";

    if (!animeList || animeList.length === 0) {

        status.textContent = "No anime found.";

        return;
    }

    status.textContent =
        `Found ${animeList.length} anime`;

    animeList.forEach(anime => {

        const data = anime.attributes;

        const image =
            data.posterImage?.large ||
            data.posterImage?.medium ||
            data.posterImage?.small;

        const card = document.createElement("div");

        card.className = "anime-card";

        card.innerHTML = `
            <img
                src="${image || ""}"
                alt="${data.canonicalTitle}"
            >

            <div class="anime-info">

                <h3>
                    ${data.canonicalTitle || "Unknown Title"}
                </h3>

                <p>
                    ⭐ Rating:
                    ${data.averageRating || "N/A"}
                </p>

                <p>
                    📅 Year:
                    ${
                        data.startDate
                            ? data.startDate.substring(0, 4)
                            : "Unknown"
                    }
                </p>

                <p>
                    🎬 Episodes:
                    ${data.episodeCount || "Unknown"}
                </p>

                <button
                    class="details-btn"
                    onclick="showAnimeDetails('${anime.id}')"
                >
                    View Details
                </button>

            </div>
        `;

        animeContainer.appendChild(card);
    });
}


// =========================
// Get Anime Details
// =========================

async function showAnimeDetails(animeId) {

    animeModal.style.display = "block";

    modalBody.innerHTML = `
        <p style="text-align:center;">
            Loading anime details...
        </p>
    `;

    try {

        const response = await fetch(
            `https://kitsu.io/api/edge/anime/${animeId}`
        );

        if (!response.ok) {
            throw new Error("Failed to load anime details");
        }

        const result = await response.json();

        displayAnimeDetails(result.data);

    } catch (error) {

        console.error(error);

        modalBody.innerHTML = `
            <p style="text-align:center;">
                Could not load anime details.
            </p>
        `;
    }
}


// =========================
// Display Details
// =========================

function displayAnimeDetails(anime) {

    const data = anime.attributes;

    const image =
        data.posterImage?.large ||
        data.posterImage?.medium ||
        data.posterImage?.small;

    const trailer = data.youtubeVideoId
        ? `https://www.youtube.com/watch?v=${data.youtubeVideoId}`
        : null;

    modalBody.innerHTML = `

        <div class="details-container">

            <img
                src="${image || ""}"
                alt="${data.canonicalTitle}"
            >

            <div class="details-info">

                <h2>
                    ${data.canonicalTitle || "Unknown Title"}
                </h2>

                <p class="japanese-title">
                    ${data.titles?.ja_jp || ""}
                </p>

                <p>
                    ⭐ <strong>Rating:</strong>
                    ${data.averageRating || "N/A"}
                </p>

                <p>
                    🎬 <strong>Episodes:</strong>
                    ${data.episodeCount || "Unknown"}
                </p>

                <p>
                    📺 <strong>Status:</strong>
                    ${data.status || "Unknown"}
                </p>

                <p>
                    📅 <strong>Released:</strong>
                    ${data.startDate || "Unknown"}
                </p>

                <p>
                    🏁 <strong>End Date:</strong>
                    ${data.endDate || "Ongoing"}
                </p>

                ${
                    trailer
                    ? `
                        <a
                            href="${trailer}"
                            target="_blank"
                            class="trailer-btn"
                        >
                            ▶ Watch Trailer
                        </a>
                    `
                    : ""
                }

                <div class="synopsis">

                    <h3>Synopsis</h3>

                    <p>
                        ${
                            data.synopsis ||
                            "No synopsis available."
                        }
                    </p>

                </div>

            </div>

        </div>
    `;
}


// =========================
// Close Modal
// =========================

closeModal.addEventListener("click", function() {

    animeModal.style.display = "none";

});


// Close when clicking outside
window.addEventListener("click", function(event) {

    if (event.target === animeModal) {

        animeModal.style.display = "none";

    }

});


// =========================
// Search Events
// =========================

searchBtn.addEventListener("click", searchAnime);

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchAnime();

    }

});