
import React from 'react';
import Navbar from './components/Navbar'; 
import Footer from './components/Footer';
import MainContent from './components/MainContent';
function App() {
  return (
    <>
      <header>
        <div className="App">
          <Navbar />
          <h1 style={{ textAlign: 'center', marginTop: '50px' }}>
            Page Content Goes Here
          </h1>
        </div>
      </header>

      <main>
      <MainContent />  
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;