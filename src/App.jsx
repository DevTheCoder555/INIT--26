import React from 'react'
import Hero from './components/Hero.jsx'
import RegistrationForm from './components/RegistrationForm.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="page">
      <main className="main">
        <Hero />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  )
}
