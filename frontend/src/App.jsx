// frontend/src/App.jsx
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import Navbar        from './Navbar'
import Home          from './Home'
import Book          from './Book'
import BookForm      from './BookForm'
import Magazine      from './Magazine'
import MagazineForm  from './MagazineForm'
import VideoGame     from './VideoGame'
import VideoGameForm from './VideoGameForm'
import './App.css'

function App() {
    const [books,      setBooks]      = useState([]);
    const [magazines,  setMagazines]  = useState([]);
    const [videoGames, setVideoGames] = useState([]);
    const [loading,    setLoading]    = useState(true);

    useEffect(() => {
        Promise.all([
            fetch('/api/books').then(res => res.json()),
            fetch('/api/magazines').then(res => res.json()),
            fetch('/api/videogames').then(res => res.json()),
        ]).then(([booksData, magazinesData, videoGamesData]) => {
            setBooks(booksData);
            setMagazines(magazinesData);
            setVideoGames(videoGamesData);
            setLoading(false);
        });
    }, []);

    // ── Book Handlers ────────────────────────────────────────────────────────────
    const handleAddBook = (newBook) => {
        setBooks([...books, newBook]);
    };

    const handleDeleteBook = (id) => {
        if (!window.confirm("Delete this book?")) return;
        fetch(`/api/books/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setBooks(books.filter(b => b.id !== id));
            });
    };

    const handleUpdateBook = (id, updatedData) => {
        fetch(`/api/books/${id}`, {
            method:  'PUT',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(updatedData),
        })
            .then(res => res.json())
            .then(savedBook => {
                setBooks(books.map(b => (b.id === id ? savedBook : b)));
            });
    };

    // ── Magazine Handlers ────────────────────────────────────────────────────────
    const handleAddMagazine = (newMagazine) => {
        setMagazines([...magazines, newMagazine]);
    };

    const handleDeleteMagazine = (id) => {
        if (!window.confirm("Delete this magazine?")) return;
        fetch(`/api/magazines/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setMagazines(magazines.filter(m => m.id !== id));
            });
    };

    const handleUpdateMagazine = (id, updatedData) => {
        fetch(`/api/magazines/${id}`, {
            method:  'PUT',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(updatedData),
        })
            .then(res => res.json())
            .then(savedMagazine => {
                setMagazines(magazines.map(m => (m.id === id ? savedMagazine : m)));
            });
    };

    // ── Video Game Handlers ──────────────────────────────────────────────────────
    const handleAddVideoGame = (newGame) => {
        setVideoGames([...videoGames, newGame]);
    };

    const handleDeleteVideoGame = (id) => {
        if (!window.confirm("Delete this video game?")) return;
        fetch(`/api/videogames/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setVideoGames(videoGames.filter(g => g.id !== id));
            });
    };

    const handleUpdateVideoGame = (id, updatedData) => {
        fetch(`/api/videogames/${id}`, {
            method:  'PUT',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(updatedData),
        })
            .then(res => res.json())
            .then(savedGame => {
                setVideoGames(videoGames.map(g => (g.id === id ? savedGame : g)));
            });
    };

    if (loading) return <h2>Loading...</h2>;

    return (
        <div className="app-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <Navbar />

            <Routes>
                {/* 1. Home */}
                <Route path="/" element={<Home />} />

                {/* 2. Book Inventory */}
                <Route path="/inventory" element={
                    <div className="book-list">
                        <h1>Current Book Inventory</h1>
                        {books.map((b) => (
                            <Book key={b.id} {...b}
                                  onDelete={handleDeleteBook}
                                  onUpdate={handleUpdateBook}
                            />
                        ))}
                    </div>
                } />

                {/* 3. Add Book */}
                <Route path="/add" element={
                    <div>
                        <h1>Add to Library</h1>
                        <BookForm onBookAdded={handleAddBook} />
                    </div>
                } />

                {/* 4. Magazine Inventory */}
                <Route path="/magazines" element={
                    <div className="book-list">
                        <h1>Current Magazine Inventory</h1>
                        {magazines.map((m) => (
                            <Magazine key={m.id} {...m}
                                      onDelete={handleDeleteMagazine}
                                      onUpdate={handleUpdateMagazine}
                            />
                        ))}
                    </div>
                } />

                {/* 5. Add Magazine */}
                <Route path="/add-magazine" element={
                    <div>
                        <h1>Add Magazine</h1>
                        <MagazineForm onMagazineAdded={handleAddMagazine} />
                    </div>
                } />

                {/* 6. Video Game Inventory */}
                <Route path="/videogames" element={
                    <div className="book-list">
                        <h1>🎮 Video Game Inventory</h1>
                        {videoGames.map((g) => (
                            <VideoGame key={g.id} {...g}
                                       onDelete={handleDeleteVideoGame}
                                       onUpdate={handleUpdateVideoGame}
                            />
                        ))}
                    </div>
                } />

                {/* 7. Add Video Game */}
                <Route path="/add-videogame" element={
                    <div>
                        <h1>Add Video Game</h1>
                        <VideoGameForm onVideoGameAdded={handleAddVideoGame} />
                    </div>
                } />
            </Routes>
        </div>
    );
}

export default App;