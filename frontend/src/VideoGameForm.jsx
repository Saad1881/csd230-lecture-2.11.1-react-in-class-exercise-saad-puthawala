// frontend/src/VideoGameForm.jsx
import { useState } from 'react';

const PLATFORMS = ['PC', 'PS5', 'Xbox Series X', 'Nintendo Switch', 'PS4', 'Xbox One'];
const GENRES    = ['RPG', 'FPS', 'Strategy', 'Platformer', 'Sports', 'Puzzle', 'Horror', 'Adventure'];

function VideoGameForm({ onVideoGameAdded }) {
    const [title,       setTitle]       = useState('');
    const [price,       setPrice]       = useState(0);
    const [copies,      setCopies]      = useState(1);
    const [genre,       setGenre]       = useState(GENRES[0]);
    const [platform,    setPlatform]    = useState(PLATFORMS[0]);
    const [releaseYear, setReleaseYear] = useState(new Date().getFullYear());

    const handleSubmit = (e) => {
        e.preventDefault();

        const newGame = {
            title,
            price:       parseFloat(price),
            copies:      parseInt(copies),
            genre,
            platform,
            releaseYear: parseInt(releaseYear),
        };

        fetch('/api/videogames', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(newGame),
        })
            .then(response => response.json())
            .then(savedGame => {
                alert("Video Game Saved!");
                onVideoGameAdded(savedGame);
                // Clear the form
                setTitle('');
                setPrice(0);
                setCopies(1);
                setGenre(GENRES[0]);
                setPlatform(PLATFORMS[0]);
                setReleaseYear(new Date().getFullYear());
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '20px', marginBottom: '20px' }}>
            <h3>Add New Video Game</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
                <input
                    type="text" placeholder="Title" value={title}
                    onChange={(e) => setTitle(e.target.value)} required
                />

                <input
                    type="number" placeholder="Price" value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min="0" step="0.01" required
                />

                <input
                    type="number" placeholder="Copies" value={copies}
                    onChange={(e) => setCopies(e.target.value)}
                    min="0" required
                />

                <label>
                    Genre:&nbsp;
                    <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                        {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                </label>

                <label>
                    Platform:&nbsp;
                    <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
                        {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </label>

                <input
                    type="number" placeholder="Release Year" value={releaseYear}
                    onChange={(e) => setReleaseYear(e.target.value)}
                    min="1970" max="2030" required
                />

                <button type="submit">Save to Database</button>
            </div>
        </form>
    );
}

export default VideoGameForm;