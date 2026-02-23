const apiKey = '5c9e9610';
const apiUrl = 'https://www.omdbapi.com/';

function searchMovies() {
  const searchInput = document.getElementById('searchInput').value;

  if (searchInput.trim() === '') {
    alert('Please enter a movie title');
    return;
  }

  const url = `${apiUrl}?apikey=${apiKey}&s=${searchInput}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.Response === 'True') {
        displayMovies(data.Search);
      } else {
        alert('No results found');
      }
    })
    .catch(error => console.error('Error fetching data:', error));
}

function displayMovies(movies) {
  const container = document.getElementById("moviesContainer");
  container.innerHTML = "";

  // 🔥 FILTER HERE
  movies = movies.filter(movie => movie.Poster !== "N/A");

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    card.innerHTML = `
      <img src="${movie.Poster}" />
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    `;


    card.addEventListener("click", () => {
      localStorage.setItem("movieID", movie.imdbID);
      window.location.href = "index2.html";
    });

    container.appendChild(card);
  });
}