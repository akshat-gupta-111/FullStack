import './App.css'
import Button from './components/Button'
import Login from './components/Login'
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const handleBtnClick = () => setCount((count) => count + 1);
  return (
    <>
      <section id="center">
        <Button count={count} handleBtnClick={handleBtnClick}/>
        <Button count={count} handleBtnClick={handleBtnClick}/>
        <Button count={count} handleBtnClick={handleBtnClick}/>
        <Button count={count} handleBtnClick={handleBtnClick}/>
      </section>
      <Login/>
    </>
  )
}

export default App
