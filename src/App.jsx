import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Info from './pages/Info';
import ExpenseList from './pages/ExpenseList';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Add from './pages/Add';

const App = () => {
  const [showSplash, setShowSplash] = useState(true);


  const initialCategories = [];

  const [expense, setExpense] = useState(() => {
    const saved = localStorage.getItem('expense');
    return saved ? JSON.parse(saved) : initialCategories;
  });

  useEffect(() => {
    localStorage.setItem('expense', JSON.stringify(expense));
  }, [expense]);
  return (
    <div>
      {showSplash ? <SplashScreen setShowSplash={setShowSplash} /> :
        <>
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home expense={expense} />} />
              <Route path="/add" element={<Add setExpense={setExpense} />} />
              <Route path="/list" element={<ExpenseList expense={expense} setExpense={setExpense} />} />
              <Route path="/info" element={<Info />} />
            </Routes>
          </div>
          <Sidebar />
        </>
      }
    </div>
  )
}

export default App
