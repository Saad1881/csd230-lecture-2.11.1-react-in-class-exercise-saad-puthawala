// frontend/src/Navbar.jsx
import { Link } from 'react-router';

function Navbar() {
    return (
        <nav style={{
            padding: '1rem',
            backgroundColor: '#222',
            color: 'white',
            marginBottom: '20px',
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap',
            borderRadius: '8px'
        }}>
            <Link to="/"              style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🏠 Home</Link>
            <Link to="/inventory"     style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>📚 Books</Link>
            <Link to="/add"           style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add Book</Link>
            <Link to="/magazines"     style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>📰 Magazines</Link>
            <Link to="/add-magazine"  style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add Magazine</Link>
            <Link to="/videogames"    style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🎮 Video Games</Link>
            <Link to="/add-videogame" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add Game</Link>
        </nav>
    );
}

export default Navbar;