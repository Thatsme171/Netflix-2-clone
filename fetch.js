const fs = require('fs');
const https = require('https');
const path = require('path');

const movies = [
    { id: 'trending_0', title: 'Dune: Part Two', search: 'Dune: Part Two' },
    { id: 'trending_1', title: 'Oppenheimer', search: 'Oppenheimer' },
    { id: 'trending_2', title: 'Top Gun: Maverick', search: 'Top Gun: Maverick' },
    { id: 'trending_3', title: 'Barbie', search: 'Barbie' },
    { id: 'trending_4', title: 'The Batman', search: 'The Batman' },
    { id: 'trending_5', title: 'Mission: Impossible 7', search: 'Mission: Impossible - Dead Reckoning Part One' },
    { id: 'action_0', title: 'John Wick: Chapter 4', search: 'John Wick: Chapter 4' },
    { id: 'action_1', title: 'The Gray Man', search: 'The Gray Man' },
    { id: 'action_2', title: 'Fast X', search: 'Fast X' },
    { id: 'action_3', title: 'Extraction 2', search: 'Extraction 2' },
    { id: 'action_4', title: 'The Woman King', search: 'The Woman King' },
    { id: 'action_5', title: 'The Fall Guy', search: 'The Fall Guy' },
    { id: 'scifi_0', title: 'Interstellar', search: 'Interstellar' },
    { id: 'scifi_1', title: 'Blade Runner 2049', search: 'Blade Runner 2049' },
    { id: 'scifi_2', title: 'Dune', search: 'Dune', year: '2021' },
    { id: 'scifi_3', title: 'Arrival', search: 'Arrival' },
    { id: 'scifi_4', title: 'Avatar: The Way of Water', search: 'Avatar: The Way of Water' },
    { id: 'scifi_5', title: 'Everything Everywhere', search: 'Everything Everywhere All at Once' }
];

async function fetchJson(url) {
    return new Promise((resolve, reject) => {
        https.get(url, res => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(JSON.parse(data)));
        }).on('error', reject);
    });
}

async function downloadImage(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, response => {
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                resolve();
            });
        }).on('error', err => {
            fs.unlink(dest, () => {});
            reject(err);
        });
    });
}

async function run() {
    let scriptContent = fs.readFileSync('script.js', 'utf8');
    
    for (const m of movies) {
        let apiUrl = `https://www.omdbapi.com/?t=${encodeURIComponent(m.search)}&apikey=trilogy`;
        if (m.year) apiUrl += `&y=${m.year}`;
        
        console.log(`Fetching info for ${m.title}...`);
        const data = await fetchJson(apiUrl);
        if (data && data.Poster && data.Poster !== 'N/A') {
            const ext = path.extname(new URL(data.Poster).pathname) || '.jpg';
            const filename = `${m.id}${ext}`;
            const filepath = path.join('assets', filename);
            console.log(`Downloading poster to ${filepath}...`);
            await downloadImage(data.Poster, filepath);
            
            // replace in script.js
            // we will replace `gradient: 'linear-gradient(...)'` for this title with `poster: 'assets/${filename}'`
            // Need a regex that matches the line with this title
            const regex = new RegExp(`{ title: '${m.title}', gradient: '[^']+' }`);
            scriptContent = scriptContent.replace(regex, `{ title: '${m.title}', poster: 'assets/${filename}' }`);
        } else {
            console.log(`No poster found for ${m.title}`);
        }
    }
    
    // Also update createMovieCard to use the poster
    scriptContent = scriptContent.replace(
        /card\.style\.backgroundImage = movie\.gradient;/g,
        "card.style.backgroundImage = `url('${movie.poster}')`;\n    card.style.backgroundSize = 'cover';\n    card.style.backgroundPosition = 'center';"
    );
    
    fs.writeFileSync('script.js', scriptContent);
    console.log('Done.');
}

run().catch(console.error);
