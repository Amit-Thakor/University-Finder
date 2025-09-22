import React from 'react';
import { SearchProvider } from './context/SearchContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import './styles/App.css';

function App() {
  return (
    <SearchProvider>
      <div className="App">
        <Navbar />
        <Home />
      </div>
    </SearchProvider>
  );
}

export default App;