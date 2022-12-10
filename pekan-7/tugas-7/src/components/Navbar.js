import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <div
            style={{
                backgroundColor: '#0B9605',
                padding: '5px 30px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                justifyContent: 'flex-end',
                fontWeight: 'bold',
            }}
        >
            <Link to="/">
                <p style={{ color: 'white', textDecoration: 'none' }}>Home</p>
            </Link>
            <Link to="/tables">
                <p style={{ color: 'white', textDecoration: 'none' }}>Table</p>
            </Link>
        </div>

    )
}

export default Navbar