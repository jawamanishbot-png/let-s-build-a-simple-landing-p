import React from 'react'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="hero">
        <div className="hero-content">
          <div className="basketball-icon">🏀</div>
          <h1 className="main-title">BASKETBALL FINAL</h1>
          <div className="subtitle">Lake Washington School District</div>
        </div>
      </header>
      
      <main className="main-content">
        <div className="event-card">
          <h2 className="event-title">Championship Game</h2>
          
          <div className="event-details">
            <div className="detail-item">
              <div className="detail-icon">📅</div>
              <div className="detail-content">
                <h3>Date</h3>
                <p>February 19th, 2026</p>
              </div>
            </div>
            
            <div className="detail-item">
              <div className="detail-icon">📍</div>
              <div className="detail-content">
                <h3>Location</h3>
                <p>Redmond Middle School Campus</p>
              </div>
            </div>
            
            <div className="detail-item">
              <div className="detail-icon">🏫</div>
              <div className="detail-content">
                <h3>Organizer</h3>
                <p>Lake Washington School District</p>
              </div>
            </div>
          </div>
          
          <div className="call-to-action">
            <h3>Don't Miss the Final!</h3>
            <p>Come support our teams in the championship game. Doors open 30 minutes before game time.</p>
            <button className="cta-button">Get Directions</button>
          </div>
        </div>
      </main>
      
      <footer className="footer">
        <p>&copy; 2026 Lake Washington School District. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App