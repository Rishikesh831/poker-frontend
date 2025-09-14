import React from 'react';
import './styles.css';

export default function App() {
  return (
    <div className="page">
      <header>
        <h1>Poker Variety</h1>
        <nav aria-label ="Main">
          <a href="#">Home</a>
          <a href="#">Rules</a>
          <a href="#">Play</a>
        </nav>
      </header>
      <main role ="main" aria-label='Poker Table Arena'>
        <section className='table-area' aria-hidden='false'>
          <div className='poker-table'role='region' aria-label='Poker Table'>
            <div className='seats' aria-hidden='false'>
              <button className="seat s1" aria-label="Seat 1 - empty">
                <div className='name'>Seat 1</div>
                <div className='chips'>-</div>
              </button>
              <button className="seat s2" aria-label="Seat 1 - empty">
                <div className='name'>Seat 2</div>
                <div className='chips'>-</div>
              </button>
              <button className="seat s3" aria-label="Seat 1 - empty">
                <div className='name'>Seat 3</div>
                <div className='chips'>-</div>
              </button>
              <button className="seat s4" aria-label="Seat 1 - empty">
                <div className='name'>Seat 4</div>
                <div className='chips'>-</div>
              </button>
              <button className="seat s5" aria-label="Seat 1 - empty">
                <div className='name'>Seat 5</div>
                <div className='chips'>-</div>
              </button>
              <button className="seat s6" aria-label="Seat 1 - empty">
                <div className='name'>Seat 6</div>
                <div className='chips'>-</div>
              </button>

            </div>
            <div className='pot' role='status' aria-live='polite' aria-atomic='true'>
              Pot: $0
            </div>
          </div>
        </section>


      </main>
      <section className='controls' role ='group' aria-label='Game Controls'>
        <button className='control-btn' aria-disabled='true'>Fold</button>
        <button className='control-btn' aria-disabled='true'>Check</button>
        <button className='control-btn' aria-disabled='true'>Call</button>
        <button className='control-btn' aria-disabled='true'>Bet</button>
        <button className='control-btn' aria-disabled='true'>Raise</button>
        <button className='control-btn' aria-disabled='true'>All-in</button>
        <button className='control-btn' aria-disabled='true'>Deal</button>
      
        <footer style={{marginTop:14, textAlign:"center", color:"#94a3b8", fontSize:13}}>
          <div>Prototype — Frontend only</div>
        </footer>
      </section>
    </div>
  );
}