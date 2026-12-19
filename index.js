const slugify = require('slugify')
const { writeFile, stat } = require('node:fs/promises');
const { Readable } = require('node:stream');
const allFilms = require('./_data/films-all.json');


let alreadyDownloadedCount = 0;
let downloadCount = 0;

// const mockResponseFailure = {"Response":"False","Error":"Movie not found!"};
// const mockResponseSuccess = {"Title":"You Can See Everything","Year":"2026","Rated":"R","Released":"16 Oct 2026","Runtime":"174 min","Genre":"Documentary, Biography","Director":"Nathan Fielder, Lance Oppenheim","Writer":"N/A","Actors":"Billy Evans, Nathan Fielder, Elizabeth Holmes","Plot":"Thirty-four days before she's sent to prison, notorious Theranos founder Elizabeth Holmes invites a skeptical film crew to document her every move. What begins as an intimate portrait becomes a mind-bending three-year journey.","Language":"English","Country":"United States","Awards":"N/A","Poster":"https://m.media-amazon.com/images/M/MV5BMDkwNGRiNjYtZTQ4MC00MWFhLWI3MjYtNzk1MDY2ZTNiY2Q4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg","Ratings":[{"Source":"Internet Movie Database","Value":"7.9/10"},{"Source":"Rotten Tomatoes","Value":"97%"},{"Source":"Metacritic","Value":"98/100"}],"Metascore":"98","imdbRating":"7.9","imdbVotes":"165","imdbID":"tt45368240","Type":"movie","DVD":"N/A","BoxOffice":"N/A","Production":"N/A","Website":"N/A","Response":"True"}

const downloadFile = (async (url, fileName) => {
    const response = await fetch(url)
    await writeFile(fileName, Readable.fromWeb(response.body))
    downloadCount++;
});

const doesFileExist = async (filePath) => {
    try {
        const stats = await stat(filePath);
        return stats.isFile();
    } catch (err) {
        return false;
    }
}

async function downloadImageForFilm(film) {
    const id = slugify(`${film.name}-${film.year}`, {
        strict: true,
        lower: true,
        trim: true,
    });
    const filePath = `./images/films/${id}.jpg`

    if (await doesFileExist(filePath)) {
        alreadyDownloadedCount++;
        return Promise.resolve();
    }

    const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(film.name)}&year=${film.year}&include_adult=false&language=en-US&page=1`;
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3YmJmMDliMDM5NWVkMTAxMzFkODA2ZjZlNzU5OGI4ZiIsIm5iZiI6MTQ4ODEwMjI2My44NzYsInN1YiI6IjU4YjJhMzc0YzNhMzY4NTI4NTAwMTk1MCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Vd1dPsCdB5XmIbYJ7JmvM-lzIOsr_jmRBQfcZewW4oA'
        }
    };
    const response = await fetch(url, options);
    const json = await response.json();

    if (!json.results || json.results.length === 0) {
        console.log('error for: ', id);
        return Promise.resolve();
    }

    const result = json.results[0];

    const imageUrl = `https://image.tmdb.org/t/p/w300${result.poster_path}`;

    if (!imageUrl) {
        console.log('no image for: ', id);
        return Promise.resolve();
    }

    try {
        await downloadFile(imageUrl, filePath);
    } catch (err) {
        console.log('download failed for', id, err);
    }

     const backgroundImageUrl = `https://image.tmdb.org/t/p/original${result.backdrop_path}`;

    if (!backgroundImageUrl) {
        console.log('no background image for: ', id);
        return Promise.resolve();
    }

     try {
        await downloadFile(backgroundImageUrl, filePath.replace('.jpg', `-background.jpg`))
    } catch (err) {
        console.log('background download failed for', id, err);
    }
}

async function main() {
    await Promise.allSettled(
        allFilms.map(film => downloadImageForFilm(film))
    );

    console.log('downloaded:', downloadCount)
    console.log('already downloaded:', alreadyDownloadedCount)
    console.log('total:', allFilms.length)
}

main();
