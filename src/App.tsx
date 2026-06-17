import './App.css'
import React, { useState } from "react"
import { type ThemeType } from './types'
import { ThemedButton } from './hoc/withTheme'

function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>("light")
  const colorRef = React.useRef<HTMLDivElement>(null);

  function toggle() {
    const newTheme: ThemeType = currentTheme === 'light' ? 'dark' : 'light';

    setCurrentTheme(newTheme);
    colorRef.current?.classList.remove(currentTheme);
    colorRef.current?.classList.add(newTheme);

    console.log(`has set ${newTheme}`);
  }

  return (
    <div className="app">
      <div className={`app-color ${currentTheme}`} ref={colorRef}></div>
      <ThemedButton theme={currentTheme} onToggle={toggle} />
    </div>
  )
}

export default App
