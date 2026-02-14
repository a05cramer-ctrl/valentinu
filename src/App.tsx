import { useState } from 'react'
import './App.css'

const CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000' // Replace with actual CA
const TWITTER_URL = 'https://twitter.com/valentinu' // Replace with actual handle

function App() {
  const [copied, setCopied] = useState(false)

  const handleCopyCA = async () => {
    await navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="valentinu-page">
      {/* Floating hearts background */}
      <div className="hearts-bg" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="heart heart-float" style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="mascot-wrapper">
            <img
              src="/mascot.png"
              alt="Valentinu Shiba mascot with Valentine hat and roses"
              className="mascot"
            />
          </div>
          <h1 className="title">VALENTINU <span className="heart-emoji">💘</span></h1>
          <p className="subtitle">Love at First Pump</p>
          <div className="hero-buttons">
            <a href={TWITTER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              𝕏 Twitter
            </a>
            <button type="button" onClick={handleCopyCA} className="btn btn-secondary">
              {copied ? '✓ Copied!' : '📋 Copy CA'}
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about">
        <div className="glass-card">
          <h2>About Valentinu</h2>
          <p>
            What happens when a Shiba falls in love with Valentine's Day? You get Valentinu — 
            the cutest, most romantic memecoin that's here to make your portfolio blush. 
            We're not just another dog coin. We're the one that brings roses to the table 
            (literally, our mascot holds them) and promises love at first pump. 
            No heartbreak, only gains. 💕
          </p>
          <p className="about-tagline">
            Because sometimes the best investment is the one that makes you say "aww" 
            before you say "to the moon."
          </p>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="section roadmap">
        <h2 className="section-title">Roadmap</h2>
        <p className="roadmap-subtitle">Our love story, one phase at a time</p>
        <div className="roadmap-timeline">
          <div className="roadmap-step glass-card">
            <span className="step-number">1</span>
            <h3>💕 Flirt</h3>
            <p>Launch, community building, first impressions. We're making eyes at the charts.</p>
          </div>
          <div className="roadmap-step glass-card">
            <span className="step-number">2</span>
            <h3>💑 Date</h3>
            <p>CEX listings, partnerships, the relationship gets serious. Diamond paws only.</p>
          </div>
          <div className="roadmap-step glass-card">
            <span className="step-number">3</span>
            <h3>💒 Marriage</h3>
            <p>Major exchange listings, merch drop, Valentine's Day special. Till death do us pump.</p>
          </div>
          <div className="roadmap-step glass-card">
            <span className="step-number">4</span>
            <h3>🌴 Honeymoon Pump</h3>
            <p>The ultimate moon mission. Champagne, roses, and life-changing gains.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Valentinu 💘 — Love at First Pump</p>
        <p className="footer-disclaimer">Not financial advice. Meme responsibly.</p>
      </footer>
    </div>
  )
}

export default App
