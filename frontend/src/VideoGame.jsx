// frontend/src/VideoGame.jsx
import { useState } from 'react';

const PLATFORMS = ['PC', 'PS5', 'Xbox Series X', 'Nintendo Switch', 'PS4', 'Xbox One'];
const GENRES    = ['RPG', 'FPS', 'Strategy', 'Platformer', 'Sports', 'Puzzle', 'Horror', 'Adventure'];

function VideoGame({ id, title, price, copies, genre, platform, releaseYear, onDelete, onUpdate }) {
    const [isEditing, setIsEditing]         = useState(false);
    const [tempTitle, setTempTitle]         = useState(title);
    const [tempPrice, setTempPrice]         = useState(price);
    const [tempCopies, setTempCopies]       = useState(copies);
    const [tempGenre, setTempGenre]         = useState(genre);
    const [tempPlatform, setTempPlatform]   = useState(platform);
    const [tempYear, setTempYear]           = useState(releaseYear);

    const handleSave = () => {
        const updatedGame = {
            id,
            title:       tempTitle,
            price:       parseFloat(tempPrice),
            copies:      parseInt(tempCopies),
            genre:       tempGenre,
            platform:    tempPlatform,
            releaseYear: parseInt(tempYear),
        };
        onUpdate(id, updatedGame);
        setIsEditing(false);
    };

    // ── Edit Mode ───────────────────────────────────────────────────────────────
    if (isEditing) {
        return (
            <div className="book-row editing" style={{
                border: '2px solid #4444ff', margin: '10px 0', padding: '15px',
                borderRadius: '8px', display: 'flex', flexWrap: 'wrap',
                gap: '10px', backgroundColor: '#eef'
            }}>
                <input
                    type="text" value={tempTitle}
                    onChange={(e) => setTempTitle(e.target.value)}
                    placeholder="Title" style={{ flex: '2 1 160px' }}
                />
                <input
                    type="number" value={tempPrice}
                    onChange={(e) => setTempPrice(e.target.value)}
                    placeholder="Price" style={{ width: '80px' }}
                />
                <input
                    type="number" value={tempCopies}
                    onChange={(e) => setTempCopies(e.target.value)}
                    placeholder="Copies" style={{ width: '70px' }}
                />
                <select value={tempGenre} onChange={(e) => setTempGenre(e.target.value)}>
                    {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                <select value={tempPlatform} onChange={(e) => setTempPlatform(e.target.value)}>
                    {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <input
                    type="number" value={tempYear}
                    onChange={(e) => setTempYear(e.target.value)}
                    placeholder="Year" style={{ width: '70px' }}
                    min="1970" max="2030"
                />
                <button onClick={handleSave}        style={{ backgroundColor: '#28a745', color: 'white' }}>Save</button>
                <button onClick={() => setIsEditing(false)} style={{ backgroundColor: '#6c757d', color: 'white' }}>Cancel</button>
            </div>
        );
    }

    // ── View Mode ───────────────────────────────────────────────────────────────
    return (
        <div className="book-row" style={{
            border: '1px solid #ccc', margin: '10px 0', padding: '15px',
            borderRadius: '8px', display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', backgroundColor: '#f9f9f9'
        }}>
            <div className="book-info" style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0 0 5px 0' }}>🎮 {title}</h3>
                <p style={{ margin: '0' }}>
                    <strong>Genre:</strong> {genre} &nbsp;|&nbsp;
                    <strong>Platform:</strong> {platform} &nbsp;|&nbsp;
                    <strong>Year:</strong> {releaseYear} &nbsp;|&nbsp;
                    <strong>Price:</strong> ${price.toFixed(2)} &nbsp;|&nbsp;
                    <strong>Copies:</strong> {copies}
                </p>
            </div>
            <div className="book-actions">
                <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#ffc107', marginRight: '5px' }}>Edit</button>
                <button onClick={() => onDelete(id)}       style={{ backgroundColor: '#ff4444', color: 'white' }}>Delete</button>
            </div>
        </div>
    );
}

export default VideoGame;