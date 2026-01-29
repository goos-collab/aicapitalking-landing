'use client'

import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Add email collection API integration
    console.log('Email submitted:', email)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-black to-brand-black opacity-90"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-brand-gold opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-brand-cyan opacity-5 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <div className="mb-8 text-6xl">👑</div>
          
          <h1 className="text-7xl md:text-8xl font-bold mb-6 gradient-text">
            AI CAPITAL KING
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-light">
            Making AI & Crypto Accessible to Everyone
          </p>
          
          <p className="text-xl md:text-2xl text-brand-cyan mb-12 font-medium">
            From 10 Years Old to 80 Years Old
          </p>

          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            No BS. No Grift. Just Truth & Systems.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button 
              disabled 
              className="px-8 py-4 bg-gray-600 text-gray-400 rounded-lg text-lg font-semibold cursor-not-allowed"
            >
              Launch Your AI Agent <span className="ml-2 text-sm">(Coming Soon)</span>
            </button>
            <a 
              href="#story" 
              className="px-8 py-4 bg-transparent border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black rounded-lg text-lg font-semibold transition-all glow-button"
            >
              Read My Story
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="mt-20 animate-bounce">
            <svg className="w-6 h-6 mx-auto text-brand-gold" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-24 px-6 bg-brand-navy">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-brand-gold text-center">My Story</h2>
          
          <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
            <p className="text-xl">
              I walked away from social media years ago.
            </p>
            
            <p>
              Reason: I got too close to truths about AI, crypto, and the power structure that made powerful people uncomfortable.
            </p>
            
            <p>
              When you show people:
            </p>
            <ul className="list-disc list-inside ml-6 space-y-2">
              <li>How wealth is really being built and stolen in the markets</li>
              <li>How they tease you with AI but don't want you truly understanding it</li>
              <li>Which systems actually work</li>
              <li>Who's winning behind closed doors</li>
            </ul>
            
            <p className="text-brand-cyan font-semibold">
              ...the game tries to remove you.
            </p>
            
            <p>
              Reach died. Pressure mounted. Peace sounded better than war.
            </p>
            
            <p>
              So I walked away and built in silence.
            </p>
            
            <p className="text-2xl font-bold text-brand-gold">
              Big mistake.
            </p>
            
            <p>
              Because in my absence, something worse took over:
            </p>
            
            <p className="text-xl">
              An army of frauds selling dreams to desperate people.
            </p>
            
            <div className="bg-brand-black p-6 rounded-lg my-8 border-l-4 border-brand-gold">
              <p className="mb-3">AI "experts" (there are some good ones) not truly teaching you how to use it unless you already understand it. Everyone is behind, and if you're 10 to 70, you better catch up—and someone needs to help you understand it better.</p>
              
              <p className="mb-3">Crypto "analysts" who've never made a profitable trade, or they hide their huge losses. Investors shilling garbage. Maxis unwilling to admit when they're wrong.</p>
              
              <p className="mb-3 text-brand-cyan font-semibold">If all they do is talk about how much money they have, they don't have it.</p>
              
              <p>"Wealth coaches" whose only income is selling you courses.</p>
            </div>
            
            <p className="text-xl">
              The signal-to-noise ratio is dead.
            </p>
            
            <p className="text-2xl font-bold text-brand-gold">
              I can't watch good people get scammed anymore—or hardworking people be left behind in understanding the future they must adapt to in order to win.
            </p>
            
            <p className="text-3xl font-bold text-center mt-12 gradient-text">
              I'm @AICapitalKing, and I'm back on a mission.
            </p>
          </div>
        </div>
      </section>

      {/* What I Teach Section */}
      <section className="py-24 px-6 bg-brand-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-4 text-brand-gold text-center">What I Teach</h2>
          <p className="text-xl text-gray-400 text-center mb-16">Systems over secrets. Truth over trends.</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-brand-gray p-8 rounded-lg card-hover border border-brand-gold/20">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-2xl font-bold text-brand-gold mb-4">AI Automation</h3>
              <p className="text-gray-300">
                Simple AI systems anyone can use. No coding required. True understanding of how to implement them.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-gray p-8 rounded-lg card-hover border border-brand-cyan/20">
              <div className="text-5xl mb-4">💎</div>
              <h3 className="text-2xl font-bold text-brand-cyan mb-4">Crypto Wealth</h3>
              <p className="text-gray-300">
                Real strategies, not pump schemes. Truth over hype. Crypto alpha you can actually use.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-brand-gray p-8 rounded-lg card-hover border border-brand-gold/20">
              <div className="text-5xl mb-4">👑</div>
              <h3 className="text-2xl font-bold text-brand-gold mb-4">Financial Freedom</h3>
              <p className="text-gray-300">
                Escape the debt system. Build generational wealth. Understand what they don't want you to know.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-brand-gray p-8 rounded-lg card-hover border border-brand-cyan/20">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold text-brand-cyan mb-4">Truth & Systems</h3>
              <p className="text-gray-300">
                Cut through BS. Real systems that work. Even when uncomfortable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What I'll Never Do Section */}
      <section className="py-24 px-6 bg-brand-navy">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-brand-gold text-center">What I'll Never Do</h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl mb-4">❌</div>
              <p className="text-lg text-gray-300">Post fake screenshots</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">❌</div>
              <p className="text-lg text-gray-300">Promise overnight riches</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">❌</div>
              <p className="text-lg text-gray-300">Compromise truth for engagement</p>
            </div>
          </div>

          <p className="text-xl text-center text-gray-300 mt-12">
            I make my money from systems, but it takes your support as well.
          </p>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-24 px-6 bg-brand-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold mb-4 text-brand-gold text-center">What's Being Built</h2>
          <p className="text-xl text-gray-400 text-center mb-16">The future is being forged right now</p>
          
          <div className="space-y-6">
            <div className="bg-brand-gray p-6 rounded-lg border-l-4 border-brand-gold">
              <h3 className="text-2xl font-bold text-brand-gold mb-2">🚀 AI Agent Installer</h3>
              <p className="text-gray-300">
                Simple setup for everyone. No terminal commands. No tech knowledge needed. Just a simple website where you click, answer questions, and your AI agent is running.
              </p>
            </div>

            <div className="bg-brand-gray p-6 rounded-lg border-l-4 border-brand-cyan">
              <h3 className="text-2xl font-bold text-brand-cyan mb-2">📊 Crypto Analysis Tools</h3>
              <p className="text-gray-300">
                Real-time portfolio tracking, market analysis, and wealth-building strategies. No hype, just data.
              </p>
            </div>

            <div className="bg-brand-gray p-6 rounded-lg border-l-4 border-brand-gold">
              <h3 className="text-2xl font-bold text-brand-gold mb-2">📚 101 Ways Book Series</h3>
              <p className="text-gray-300">
                Comprehensive guides for Families, Entrepreneurs, Traders, and Content Creators. Real systems, real examples, real results.
              </p>
            </div>

            <div className="bg-brand-gray p-6 rounded-lg border-l-4 border-brand-cyan">
              <h3 className="text-2xl font-bold text-brand-cyan mb-2">🏰 Community & Resources</h3>
              <p className="text-gray-300">
                A kingdom of people who value truth over trends, systems over secrets, and building wealth instead of chasing it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Email Signup Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-brand-navy to-brand-black">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-5xl mb-6">👑</div>
          <h2 className="text-5xl font-bold mb-6 gradient-text">Join the Kingdom</h2>
          <p className="text-xl text-gray-300 mb-8">
            Be first to know when we launch
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 px-6 py-4 bg-brand-gray text-white rounded-lg border border-brand-gold/30 focus:border-brand-gold focus:outline-none"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-brand-gold text-brand-black rounded-lg font-bold hover:bg-yellow-500 transition-all glow-button"
              >
                {submitted ? '✓ Joined!' : 'Join'}
              </button>
            </div>
          </form>
          
          <p className="text-sm text-gray-500 mt-4">
            No spam. Just truth and systems.
          </p>
        </div>
      </section>

      {/* Mission Statement Section */}
      <section className="py-24 px-6 bg-brand-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-brand-gold">I'm Here to Build a Kingdom of People Who:</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="p-6">
              <div className="text-5xl mb-4">✓</div>
              <p className="text-xl text-gray-300">Value truth over trends</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">✓</div>
              <p className="text-xl text-gray-300">Want systems over secrets</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">✓</div>
              <p className="text-xl text-gray-300">Build wealth instead of chasing it</p>
            </div>
          </div>

          <p className="text-2xl text-brand-cyan font-bold mt-12">
            If that's you, you're in the right place.
          </p>
        </div>
      </section>

      {/* Social Links Section */}
      <section className="py-16 px-6 bg-brand-navy">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-8 text-brand-gold">Connect With Me</h3>
          
          <div className="flex justify-center gap-8">
            <a 
              href="https://x.com/AICapitalKing" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-brand-gray hover:bg-brand-gold hover:text-brand-black rounded-lg transition-all text-lg font-semibold"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              @AICapitalKing
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-brand-black border-t border-brand-gold/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <p className="text-2xl font-bold gradient-text mb-4">👑 AI CAPITAL KING 👑</p>
            <p className="text-gray-400 mb-8">
              Making AI & Crypto Accessible to Everyone
            </p>
            <p className="text-sm text-gray-500">
              © 2025 AI Capital King. All rights reserved.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Truth over trends. Systems over secrets. Let's build something real.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
