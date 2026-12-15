const cards = [...document.querySelectorAll('.movie-card')];
const filters = [...document.querySelectorAll('.filter')];
const search = document.querySelector('#movie-search');
const emptyState = document.querySelector('#empty-state');
let activeGenre = 'all';

function updateMovies() {
    const query = search.value.trim().toLocaleLowerCase('tr');
    let visibleCount = 0;

    cards.forEach((card) => {
        const matchesGenre = activeGenre === 'all' || card.dataset.genre.includes(activeGenre);
        const matchesSearch = card.dataset.title.toLocaleLowerCase('tr').includes(query);
        const visible = matchesGenre && matchesSearch;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
    });

    emptyState.hidden = visibleCount > 0;
}

filters.forEach((button) => {
    button.addEventListener('click', () => {
        activeGenre = button.dataset.filter;
        filters.forEach((filter) => filter.classList.toggle('active', filter === button));
        updateMovies();
    });
});

search.addEventListener('input', updateMovies);
