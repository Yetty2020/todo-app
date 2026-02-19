import React, {useState, useEffect} from 'react'
import TodoPage from './Components/TodoPage'
import { FiSun, FiMoon } from 'react-icons/fi';

export default function App() {
  const [theme,setTheme] = useState <'light'| 'dark'>(
    () => {
      return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
    }
  )

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme); // Save theme to localStorage
      return newTheme;
    });
  };
  useEffect(() => {
    document.documentElement.className = theme; // Apply theme to <html> for global styles
  }, [theme]);


  return (
    <div className={`${theme === 'light'? 'bg-[var(--very-dark-blue)]': 'bg-[var(--very-light-greyish-blue)]'} min-h-screen`} >
    <div className={`${theme === "light" 
      ?
       "bg-[url('../src/assets/images/bg-desktop-dark.jpg')]" 
       : 
       "bg-[url('../src/assets/images/bg-desktop-light.jpg')] "} bg-no-repeat bg-cover h-[30vh]`}>
        

        <header className='flex items-center  justify-between   mx-auto py-8 px-5'>
        <h1 className='text-[var(--my-color)] text-3xl'>TODO</h1>
        
        
      <button onClick={toggleTheme}>
        {theme === 'light' ? <FiMoon className='text-3xl cursor-pointer' /> : <FiSun className='text-3xl cursor-pointer' />}
      </button>
      </header>

      <div className="flex items-center justify-center w-[40%] mx-auto">
      
      <TodoPage/>
      </div>
      
    </div>
    </div>
  )
}
