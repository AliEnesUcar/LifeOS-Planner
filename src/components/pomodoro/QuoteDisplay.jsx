import { useState, useEffect } from 'react'

const QUOTES = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Focus looks like saying no.", author: "Steve Jobs" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
    { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" }
]

const QuoteDisplay = () => {
    const [quote, setQuote] = useState(QUOTES[0])

    useEffect(() => {
        // Pick a random quote on mount
        const randomIndex = Math.floor(Math.random() * QUOTES.length)
        setQuote(QUOTES[randomIndex])
    }, [])

    return (
        <div className="text-center max-w-2xl mx-auto p-6 animate-in fade-in duration-1000">
            <blockquote className="text-2xl md:text-3xl font-light italic font-serif leading-relaxed opacity-90">
                "{quote.text}"
            </blockquote>
            <p className="mt-4 text-sm font-semibold uppercase tracking-widest opacity-60">
                — {quote.author}
            </p>
        </div>
    )
}

export default QuoteDisplay
