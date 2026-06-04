import { useState } from 'react';

// Task 1 components
import ProductHeader from './components_task1/ProductHeader';
import ProductDetails from './components_task1/ProductDetails';
import ProductFooter from './components_task1/ProductFooter';

// Task 2 components
import TeamHeader from './components_task2/TeamHeader';
import TeamList from './components_task2/TeamList';
import TeamFooter from './components_task2/TeamFooter';

import './App.css';

function App() {
  const [activePage, setActivePage] = useState('product');

  return (
    <div className="app">
      <nav className="app-nav">
        <button
          className={activePage === 'product' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setActivePage('product')}
        >
          Продукт
        </button>
        <button
          className={activePage === 'team' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setActivePage('team')}
        >
          Команда
        </button>
      </nav>

      <main className="app-content">
        {activePage === 'product' && (
          <div className="page-wrapper">
            <ProductHeader />
            <ProductDetails />
            <ProductFooter />
          </div>
        )}
        {activePage === 'team' && (
          <div className="page-wrapper">
            <TeamHeader />
            <TeamList />
            <TeamFooter />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
