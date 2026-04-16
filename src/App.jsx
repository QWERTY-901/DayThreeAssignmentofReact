import React from 'react';
import './index.css';
import HeaderFooter from './components/exercises/HeaderFooter';
import StatusCard from './components/exercises/StatusCard';
import NavLink from './components/exercises/NavLink';

function App() {
  return (
    <div className="App">
      {/* Exercise 3: Branded Header */}
      <HeaderFooter />

      <main style={{ padding: '40px 20px', paddingBottom: '100px' }}>

        {/* Exercise 4: Responsive Link */}
        <section style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h3>Exercise 4: Responsive Link</h3>
          <NavLink text="Desktop Only Link (Resize your window!)" />
        </section>

        {/* Exercise 2: Dynamic Styled Components */}
        <section>
          <h3 style={{ textAlign: 'center' }}>Exercise 2: Dynamic Status Cards</h3>
          <StatusCard type="success" message="Transaction was successful!" />
          <StatusCard type="error" message="Payment failed. Please try again." />
        </section>

      </main>

      {/* Exercise 3: Branded Footer is already inside HeaderFooter component */}
    </div>
  );
}

export default App;