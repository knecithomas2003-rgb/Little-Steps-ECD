import './App.css'
import { useState, useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [points, setPoints] = useState(() => parseInt(localStorage.getItem('points')) || 0)
  const [clicks, setClicks] = useState(() => parseInt(localStorage.getItem('clicks')) || 0)
  const [likes, setLikes] = useState(() => JSON.parse(localStorage.getItem('likes')) || {})
  const [timeSpent, setTimeSpent] = useState(() => parseInt(localStorage.getItem('timeSpent')) || 0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSpent(prev => {
        const newTime = prev + 1
        localStorage.setItem('timeSpent', newTime)
        // Earn 1 point per minute
        if (newTime % 60 === 0) {
          setPoints(p => {
            const newPoints = p + 1
            localStorage.setItem('points', newPoints)
            return newPoints
          })
        }
        return newTime
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    localStorage.setItem('points', points)
  }, [points])

  useEffect(() => {
    localStorage.setItem('clicks', clicks)
  }, [clicks])

  useEffect(() => {
    localStorage.setItem('likes', JSON.stringify(likes))
  }, [likes])

  const questions = [
    {
      question: "What is the capital of Jamaica?",
      options: ["Kingston", "Montego Bay", "Ocho Rios"],
      answer: "Kingston"
    },
    {
      question: "How many continents are there?",
      options: ["5", "6", "7"],
      answer: "7"
    },
    {
      question: "What color is the sky on a clear day?",
      options: ["Blue", "Green", "Red"],
      answer: "Blue"
    }
  ]

  const handleAnswer = (option) => {
    setSelectedAnswer(option)
    setClicks(c => c + 1)
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1)
      setPoints(points + 10)
    }
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer('')
      }, 1000)
    } else {
      setShowResult(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
    setSelectedAnswer('')
  }

  const handleClick = () => {
    setClicks(c => c + 1)
    setPoints(p => p + 1) // Earn 1 point per click
  }

  const handleLike = (section) => {
    setLikes(l => ({ ...l, [section]: (l[section] || 0) + 1 }))
    setPoints(p => p + 2) // Earn 2 points per like
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  return (
    <div className="app">
      <header>
        <h1>Little Steps ECD</h1>
        <p>Every Child Deserves to Shine Bright! ✨</p>
        <div className="stats">
          <span>🌟 Points: {points}</span>
          <span>👆 Clicks: {clicks}</span>
          <span>⏱️ Time: {formatTime(timeSpent)}</span>
        </div>
      </header>
      <section className="stages">
        <h2>Five Stages of Amazing Growth! 🌱</h2>
        <div className="stage">
          <h3>👶 Ages 0–1 Hello World! 👶</h3>
          <p><strong>Infant Stage:</strong> Sensory Play, Bonding, Motor Reflexes, Language Sounds</p>
          <button onClick={() => { handleClick(); alert('Sensory play helps babies learn through touch!'); }}>Learn More</button>
          <button onClick={() => handleLike('infant')} className="like-btn">👍 Like ({likes.infant || 0})</button>
        </div>
        <div className="stage">
          <h3>🚶 Ages 1–2 First Steps! 🚶</h3>
          <p><strong>Toddler Beginnings:</strong> First Words, Walking & Balance, Object Permanence, Social Awareness</p>
          <button onClick={() => alert('Walking helps toddlers explore their world!')}>Explore</button>
        </div>
        <div className="stage">
          <h3>🔍 Ages 2–3 Curious Minds! 🔍</h3>
          <p><strong>Early Exploration:</strong> Numeracy Concepts, Creative Expression, Independence Skills, Peer Play</p>
          <button onClick={() => alert('Counting is fun! 1, 2, 3...')}>Count with Me</button>
        </div>
        <div className="stage">
          <h3>📝 Ages 3–4 Getting Ready! 📝</h3>
          <p><strong>Pre-Kindergarten:</strong> Phonics & Pre-Reading, Pre-Writing Skills, Problem Solving, Emotional Regulation</p>
          <button onClick={() => alert('ABC... Learning letters is exciting!')}>ABC Fun</button>
        </div>
        <div className="stage">
          <h3>🎒 Ages 4–5 Almost There! 🎒</h3>
          <p><strong>Kindergarten Readiness:</strong> Full Literacy Prep, Numeracy Fluency, Critical Thinking, Community & Culture</p>
          <button onClick={() => alert('Reading stories builds imagination!')}>Story Time</button>
        </div>
      </section>
      <section className="primary">
        <h2>Primary School Adventures (Ages 6-12) 📚</h2>
        <p>Building on early learning with core subjects aligned to Jamaican National Standards Curriculum.</p>
        <div className="subject">
          <h3>Language Arts</h3>
          <p>Reading, writing, comprehension, and communication skills.</p>
          <button onClick={() => alert('Write a short story about Jamaica!')}>Write Now</button>
        </div>
        <div className="subject">
          <h3>Mathematics</h3>
          <p>Numbers, shapes, problem-solving, and logical thinking.</p>
          <button onClick={() => alert('Math is everywhere! Solve: 5 + 3 = ?')}>Math Challenge</button>
        </div>
        <div className="subject">
          <h3>Science</h3>
          <p>Exploring the natural world, experiments, and scientific inquiry.</p>
          <button onClick={() => alert('What happens when you mix colors?')}>Experiment</button>
        </div>
        <div className="subject">
          <h3>Social Studies</h3>
          <p>Jamaican history, geography, culture, and citizenship.</p>
          <button onClick={() => alert('Jamaica is beautiful! Learn about our islands.')}>Explore Jamaica</button>
        </div>
        <div className="subject">
          <h3>Religious Education</h3>
          <p>Moral values, ethics, and spiritual development.</p>
          <button onClick={() => alert('Be kind and respectful to others.')}>Values Lesson</button>
        </div>
        <div className="subject">
          <h3>Creative Arts</h3>
          <p>Music, art, drama, and physical education.</p>
          <button onClick={() => alert('Draw your favorite animal!')}>Create Art</button>
        </div>
      </section>
      <section className="games">
        <h2>Fun Interactive Games! 🎮</h2>
        {!showResult ? (
          <div className="quiz">
            <h3>{questions[currentQuestion].question}</h3>
            <div className="options">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className={selectedAnswer === option ? (option === questions[currentQuestion].answer ? 'correct' : 'incorrect') : ''}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="result">
            <h3>Quiz Complete!</h3>
            <p>Your score: {score} out of {questions.length}</p>
            <button onClick={resetQuiz}>Play Again</button>
          </div>
        )}
      </section>
      <section className="multimedia">
        <h2>Multimedia Learning! 📹🎵</h2>
        <div className="media-item">
          <h3>Educational Video</h3>
          <video controls width="400">
            <source src="placeholder.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <p>Watch a fun video about Jamaican wildlife! (Placeholder - add actual video file)</p>
        </div>
        <div className="media-item">
          <h3>Story Time Audio</h3>
          <audio controls>
            <source src="placeholder.mp3" type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
          <p>Listen to a Creole folktale! (Placeholder - add actual audio file)</p>
        </div>
      </section>
      <section className="monetization">
        <h2>Support Little Steps ECD & Unlock More Fun! 🎉</h2>
        <p>Help us keep creating amazing educational content for Jamaican children. Your support allows us to add more games, videos, and resources!</p>
        <div className="earn-options">
          <div className="option">
            <h3>🎮 Play & Earn Rewards</h3>
            <p>Earn points by completing quizzes and games. Redeem for virtual badges or unlock bonus content!</p>
            <button onClick={() => { setPoints(points + 5); alert('Earned 5 bonus points! Keep exploring.'); }}>Play to Earn</button>
          </div>
          <div className="option">
            <h3>💎 Premium Access</h3>
            <p>Get unlimited access to advanced games, exclusive videos, and printable worksheets.</p>
            <p><strong>Choose Payment Method:</strong></p>
            <button onClick={() => window.open(import.meta.env.VITE_STRIPE_PREMIUM_LINK, '_blank')}>Pay with Credit Card (Stripe)</button>
            <button onClick={() => window.open(`https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=${import.meta.env.VITE_PAYPAL_BUTTON_ID}`, '_blank')}>Pay with PayPal</button>
            <button onClick={() => alert('Bank transfer details: Account XXXX. Contact support for setup.')}>Bank Transfer</button>
          </div>
          <div className="option">
            <h3>❤️ Donate & Support</h3>
            <p>Make a one-time donation to support our mission of quality education for all Jamaican children.</p>
            <p><strong>Choose Payment Method:</strong></p>
            <button onClick={() => window.open(`https://www.paypal.com/donate?hosted_button_id=${import.meta.env.VITE_PAYPAL_BUTTON_ID}`, '_blank')}>Donate via PayPal</button>
            <button onClick={() => window.open(import.meta.env.VITE_STRIPE_DONATION_LINK, '_blank')}>Donate via Credit Card</button>
            <button onClick={() => alert('Crypto donations: BTC address: 1ABC... Contact for details.')}>Donate Crypto</button>
          </div>
          <div className="option">
            <h3>📚 Educational Resources</h3>
            <p>Check out recommended books and materials to enhance learning at home.</p>
            <button onClick={() => window.open('https://www.amazon.com/s?k=jamaican+children+books', '_blank')}>Shop Resources</button>
          </div>
        </div>
        <div className="ads-placeholder">
          <h3>Advertisement</h3>
          <div className="ad-banner">
            <p>Ad Space - Google AdSense Integrated</p>
            <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${import.meta.env.VITE_ADSENSE_CLIENT}`} crossorigin="anonymous"></script>
            <ins class="adsbygoogle" style="display:block" data-ad-client={import.meta.env.VITE_ADSENSE_CLIENT} data-ad-slot="XXXXXXXXXX" data-ad-format="auto" data-full-width-responsive="true"></ins>
            <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
          </div>
        </div>
      </section>
      <section className="facilitator">
        <h3>Ms. Janice Allen</h3>
        <p>Lead Curriculum Facilitator 🎓</p>
        <p>🏅 NCTVET Certified All Facilitators ✅ ⭐ 🎮</p>
      </section>
      <footer>
        <p>© 2026 Little Steps ECD. All rights reserved. Made with ❤️ in Jamaica 🇯🇲</p>
      </footer>
    </div>
  )
}

export default App