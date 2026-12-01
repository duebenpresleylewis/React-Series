import React, { useContext } from 'react'
import { ThemeContext } from '../App';
const ChildC = () => {
    const {theme, toggleTheme} = useContext(ThemeContext);
  return (
    <div>
        <button onClick={toggleTheme}>Change Theme, Current theme: {theme}</button>
    </div>
  )
}

export default ChildC