import React from 'react';
// We don't need to import index.css here if it's already in main.jsx,
// but it's good practice to ensure it's loaded.

const HeaderFooter = () => {
    return (
        <>
            <header className="branded-header">
                <h1>Day 3 React Assignment</h1>
            </header>

            <div style={{ padding: '20px', textAlign: 'center' }}>
                <h3>Exercise 1: Global CSS Button</h3>
                <button className="btn">Blue Branding Button</button>
            </div>

            <footer className="branded-footer" style={{ position: 'fixed', bottom: 0, width: '100%' }}>
                <p>Brand Primary Style</p>
            </footer>
        </>
    );
};

export default HeaderFooter;