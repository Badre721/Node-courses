import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './Components/Header'
import Hero from './Components/Hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='bg-gradient-to-r from-[#60075C] via-[#4C0050] to-[#2f0954]
     min-h-screen px-8 md:px-14 lg:px-36 pb-10'>
      <Header/>
      <Hero/>
    </div>
  )
}

export default App
