import React, { useContext } from 'react'
import { ThemeDataContext } from './contexts/ThemeContext'
import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';

const App = () => {
  const {theme, toggleTheme} = useContext(ThemeDataContext);

  return (
    <div data-theme={theme} className='w-full bg-blue-400 dark:bg-zinc-900'>


      <Routes>
        <Route path='/' element={<HomePage/>} />
      </Routes>
    </div>
  )
}

export default App