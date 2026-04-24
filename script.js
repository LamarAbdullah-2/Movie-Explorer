const movieInput = document.getElementById("movieInput");
const searchBtn = document.getElementById("searchBtn");
const movieResult = document.getElementById("movieResult");
const message = document.getElementById("message");
const modeBtn = document.getElementById("modeBtn");

const apiKey = "16d29fd";

// Event 1: click
searchBtn.addEventListener("click", searchMovie);

// Event 2: keyup
movieInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        searchMovie();
    }
});

// Light is default. Click to switch to dark.
modeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        modeBtn.textContent = "☀️";
    } else {
        modeBtn.textContent = "🌙";
    }
});

async function searchMovie() {
    const movieName = movieInput.value.trim();

    if (movieName === "") {
        showMessage("Please enter a movie name.", "error");
        return;
    }

    try {
        const response = await fetch(`https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`);
        const data = await response.json();

        if (data.Response === "False") {
            showMessage("Movie not found. Please try another name.", "error");
            movieResult.innerHTML = "";
            return;
        }

        showMessage("Movie found successfully!", "success");
        displayMovie(data);

    } catch (error) {
        showMessage("Failed to fetch movie data. Please try again later.", "error");
    }
}

function displayMovie(movie) {
    movieResult.innerHTML = "";

    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    movieCard.innerHTML = `
        <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/220x330?text=No+Image"}" alt="${movie.Title} poster">

        <div class="movie-info">
            <h2>${movie.Title}</h2>
            <p><strong>Year:</strong> ${movie.Year}</p>
            <p><strong>Genre:</strong> ${movie.Genre}</p>
            <p><strong>IMDb Rating:</strong> ${movie.imdbRating}</p>
            <p><strong>Director:</strong> ${movie.Director}</p>
            <p><strong>Actors:</strong> ${movie.Actors}</p>
            <p><strong>Language:</strong> ${movie.Language}</p>
            <p><strong>Country:</strong> ${movie.Country}</p>
            <p><strong>Plot:</strong> ${movie.Plot}</p>
            
        </div>
    `;

    // Event 3: dblclick
    movieCard.addEventListener("dblclick", function () {
        movieCard.remove();
        showMessage("Movie card removed.", "success");
    });

    movieResult.appendChild(movieCard);
}

function showMessage(text, type) {
    message.textContent = text;
    message.style.display = "block";

    if (type === "success") {
        message.style.backgroundColor = "var(--success-bg)";
        message.style.color = "var(--success-text)";
        message.style.border = "1px solid var(--success-text)";
    } else {
        message.style.backgroundColor = "#FEE2E2";
        message.style.color = "#991B1B";
        message.style.border = "1px solid #991B1B";
    }
}