const movieTitles = [
    "The Godfather",
    "The Godfather Part II",
    "The Dark Knight",
    "The Shawshank Redemption",
    "Pulp Fiction",
    "The Lord of the Rings: The Fellowship of the Ring",
    "The Lord of the Rings: The Two Towers",
    "The Lord of the Rings: The Return of the King",
    "Forrest Gump",
    "Inception",
    "Fight Club",
    "Star Wars: Episode IV - A New Hope",
    "Star Wars: Episode V - The Empire Strikes Back",
    "Star Wars: Episode VI - Return of the Jedi",
    "The Matrix",
    "Goodfellas",
    "The Silence of the Lambs",
    "Saving Private Ryan",
    "Schindler's List",
    "Interstellar",
    "The Green Mile",
    "Se7en",
    "Gladiator",
    "Jurassic Park",
    "Titanic",
    "Avatar",
    "Avengers: Endgame",
    "Avengers: Infinity War",
    "Iron Man",
    "Captain America: The Winter Soldier",
    "Thor: Ragnarok",
    "Black Panther",
    "Doctor Strange",
    "Guardians of the Galaxy",
    "Spider-Man: Homecoming",
    "Spider-Man: No Way Home",
    "Batman Begins",
    "The Dark Knight Rises",
    "Joker",
    "The Prestige",
    "Memento",
    "Dunkirk",
    "Oppenheimer",
    "The Departed",
    "The Wolf of Wall Street",
    "Shutter Island",
    "Casino",
    "Raging Bull",
    "Taxi Driver",
    "Scarface",
    "Heat",
    "The Social Network",
    "Gone Girl",
    "The Pianist",
    "Life Is Beautiful",
    "Amélie",
    "City of God",
    "Spirited Away",
    "Princess Mononoke",
    "My Neighbor Totoro",
    "Akira",
    "Grave of the Fireflies",
    "Your Name",
    "Parasite",
    "Oldboy",
    "Memories of Murder",
    "Train to Busan",
    "The Handmaiden",
    "The Raid",
    "Mad Max: Fury Road",
    "Alien",
    "Aliens",
    "Blade Runner",
    "Blade Runner 2049",
    "The Terminator",
    "Terminator 2: Judgment Day",
    "Rocky",
    "Rambo: First Blood",
    "Top Gun",
    "Top Gun: Maverick",
    "Die Hard",
    "Back to the Future",
    "Back to the Future Part II",
    "Back to the Future Part III",
    "Indiana Jones and the Raiders of the Lost Ark",
    "Indiana Jones and the Last Crusade",
    "Pirates of the Caribbean: The Curse of the Black Pearl",
    "Pirates of the Caribbean: Dead Man's Chest",
    "Pirates of the Caribbean: At World's End",
    "Pirates of the Caribbean: On Stranger Tides",
    "Pirates of the Caribbean: Dead Men Tell No Tales",
    "Harry Potter and the Sorcerer's Stone",
    "Harry Potter and the Prisoner of Azkaban",
    "Harry Potter and the Deathly Hallows: Part 2",
    "Toy Story",
    "Toy Story 2",
    "Toy Story 3",
    "Finding Nemo",
    "Up",
    "WALL·E",
    "Inside Out",
    "Coco",
    "The Incredibles",
    "Monsters, Inc.",
    "Ratatouille",
    "A Bug's Life",
    "Cars",
    "Frozen",
    "Frozen II",
    "Zootopia",
    "Moana",
    "Beauty and the Beast",
    "The Lion King",
    "Aladdin",
    "Mulan",
    "Hercules",
    "Tarzan",
    "Snow White and the Seven Dwarfs",
    "Cinderella",
    "Bambi",
    "Pinocchio",
    "The Truman Show",
    "Eternal Sunshine of the Spotless Mind",
    "Her",
    "Lost in Translation",
    "Whiplash",
    "La La Land",
    "Birdman",
    "Black Swan",
    "The Grand Budapest Hotel",
    "No Country for Old Men",
    "There Will Be Blood",
    "Fargo",
    "The Big Lebowski",
    "The Shining",
    "A Clockwork Orange",
    "Full Metal Jacket",
    "2001: A Space Odyssey",
    "Apocalypse Now",
    "Platoon",
    "Braveheart",
    "The Sixth Sense",
    "Unbreakable",
    "Split",
    "Glass",
    "Jaws",
    "E.T. the Extra-Terrestrial",
    "Close Encounters of the Third Kind",
    "Logan",
    "Deadpool",
    "X-Men",
    "X2: X-Men United",
    "X-Men: Days of Future Past",
    "The Hunger Games",
    "The Hunger Games: Catching Fire",
    "The Hunger Games: Mockingjay – Part 1",
    "The Hunger Games: Mockingjay – Part 2",
    "The Bourne Identity",
    "The Bourne Supremacy",
    "The Bourne Ultimatum",
    "Mission: Impossible",
    "Mission: Impossible – Fallout",
    "John Wick",
    "John Wick: Chapter 2",
    "John Wick: Chapter 3 – Parabellum",
    "John Wick: Chapter 4",
    "A Quiet Place",
    "A Quiet Place Part II",
    "Get Out",
    "Us",
    "Nope",
    "The Exorcist",
    "Halloween",
    "Scream",
    "It",
    "It Chapter Two",
    "Casino Royale",
    "Skyfall",
    "No Time to Die",
    "GoldenEye",
    "The Notebook",
    "The Fault in Our Stars",
    "Pride & Prejudice",
    "The Hangover",
    "Superbad",
    "Step Brothers",
    "Anchorman",
    "Mean Girls",
    "The Conjuring",
    "The Conjuring 2",
    "Insidious",
    "Sinister",
    "Hereditary",
    "The Lighthouse",
    "The Witch",
    "Midsommar",
    "Arrival",
    "Annihilation",
    "Ex Machina",
    "Gravity",
    "Children of Men",
    "District 9",
    "Edge of Tomorrow",
    "Slumdog Millionaire",
    "The King's Speech",
    "Argo",
    "12 Years a Slave",
    "Moonlight"
]
// list film :D

function search(id, outId) {
    // text inputan user
    const text = document.getElementById(id).value;
    // div movie titles e dimasukkin
    const out = document.getElementById(outId);
    const movieShownMax = 15;

    // substr movie count
    let i = 0;
    for (let title of movieTitles) {
        // the title isn't a substr of text (case-insensitive)
        if (!title.toLowerCase().includes(text.toLowerCase())) {
            continue;
        }

        // creates link element for every title
        titleDiv = document.createElement('a');
        // links the elem to movie-details page
        // tpi movie details cmn ada interstellar :')
        // gr2 capek 🙏
        titleDiv.setAttribute('href', 'movie-details.html');
        titleDiv.innerHTML = title;
        out.appendChild(titleDiv);
        i++;

        // nge stop loop wkt jumlah movie lbh dari maks
        if (i == movieShownMax) break;
    }

    // ngereturn jumlah movie yg muncul
    return i;
}

// cukup jelas lah ya
function clearDiv(id) {
    document.getElementById(id).innerHTML = '';
}

const searchBar = document.getElementById('search');
const searchItem = document.getElementById('search-items');
searchItem.style.display = 'none';
document.getElementById('search').addEventListener("input", (event) => {
    clearDiv('search-items');
    const movieCount = search('search', 'search-items');
    if (searchBar.value === '' || movieCount === 0) {
        searchItem.style.display = 'none';
    } else {
        searchItem.style.display = 'flex';
    }
});
