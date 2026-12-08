
import { useState } from 'react'
// Concept	                   Meaning
// State          ->             Lifting	Moving state to a common parent
// Props	        ->             Passing data from parent to child
// Callback function	  ->       Child calls a function received from parent

const Toggle = ({ darkMode, setDarkMode }) => {

  return (
    <div>
      <button onClick={() => setDarkMode(prev => !prev)}>
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </div>
  )
}

export default Toggle