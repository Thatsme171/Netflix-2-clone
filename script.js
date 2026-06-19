const navbar = document.getElementById('navbar');

const movieCollections = {
    trending: [
        { title: 'Dune: Part Two', poster: 'assets/trending_0.jpg' },
        { title: 'Oppenheimer', poster: 'assets/trending_1.jpg' },
        { title: 'Top Gun: Maverick', poster: 'assets/trending_2.jpg' },
        { title: 'Barbie', poster: 'assets/trending_3.jpg' },
        { title: 'The Batman', poster: 'assets/trending_4.jpg' },
        { title: 'Mission: Impossible 7', poster: 'assets/trending_5.jpg' }
    ],
    action: [
        { title: 'John Wick: Chapter 4', poster: 'assets/action_0.jpg' },
        { title: 'The Gray Man', poster: 'assets/action_1.jpg' },
        { title: 'Fast X', poster: 'assets/action_2.jpg' },
        { title: 'Extraction 2', poster: 'assets/action_3.jpg' },
        { title: 'The Woman King', poster: 'assets/action_4.jpg' },
        { title: 'The Fall Guy', poster: 'assets/action_5.jpg' }
    ],
    scifi: [
        { title: 'Interstellar', poster: 'assets/scifi_0.jpg' },
        { title: 'Blade Runner 2049', poster: 'assets/scifi_1.jpg' },
        { title: 'Dune', poster: 'assets/scifi_2.jpg' },
        { title: 'Arrival', poster: 'assets/scifi_3.jpg' },
        { title: 'Avatar: The Way of Water', poster: 'assets/scifi_4.jpg' },
        { title: 'Everything Everywhere', poster: 'assets/scifi_5.jpg' }
    ]
};

function createMovieCard(movie) {
    const card = document.createElement('article');
    card.className = 'movie-card';
    card.style.backgroundImage = movie.poster ? `url('${movie.poster}')` : movie.gradient;
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';
    card.innerHTML = `
        <span class="movie-badge">Now Streaming</span>
        <strong class="movie-title">${movie.title}</strong>
    `;
    return card;
}

function renderMovies(rowId) {
    const row = document.getElementById(rowId);
    if (!row || !movieCollections[rowId]) return;

    row.innerHTML = '';
    movieCollections[rowId].forEach((movie) => row.appendChild(createMovieCard(movie)));
}

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

window.addEventListener('DOMContentLoaded', () => {
    Object.keys(movieCollections).forEach(renderMovies);
    updateAuthUI();
});

// Auth Logic
const signInBtn = document.getElementById('signInBtn');
const signOutBtn = document.getElementById('signOutBtn');
const profileContainer = document.getElementById('profileContainer');
const searchIcon = document.getElementById('searchIcon');
const notifIcon = document.getElementById('notifIcon');

function updateAuthUI() {
    const isSignedIn = localStorage.getItem('isSignedIn') === 'true';
    if (isSignedIn) {
        if(signInBtn) signInBtn.style.display = 'none';
        if(profileContainer) profileContainer.style.display = 'flex';
        if(searchIcon) searchIcon.style.display = 'block';
        if(notifIcon) notifIcon.style.display = 'block';
    } else {
        if(signInBtn) signInBtn.style.display = 'block';
        if(profileContainer) profileContainer.style.display = 'none';
        if(searchIcon) searchIcon.style.display = 'none';
        if(notifIcon) notifIcon.style.display = 'none';
    }
}

if(signInBtn) {
    signInBtn.addEventListener('click', () => {
        localStorage.setItem('isSignedIn', 'true');
        updateAuthUI();
    });
}

if(signOutBtn) {
    signOutBtn.addEventListener('click', () => {
        localStorage.setItem('isSignedIn', 'false');
        updateAuthUI();
    });
}
