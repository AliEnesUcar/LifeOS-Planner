import { useState, useEffect, useRef } from 'react'
import { Mic, MicOff } from 'lucide-react'

const VoiceInput = ({ onInput }) => {
    const [isListening, setIsListening] = useState(false)
    const [isSupported, setIsSupported] = useState(false)
    const recognitionRef = useRef(null)

    useEffect(() => {
        // Check browser support
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            setIsSupported(true)
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
            const recognition = new SpeechRecognition()

            recognition.continuous = false
            recognition.interimResults = false
            recognition.lang = 'en-US' // Could make this configurable

            recognition.onstart = () => setIsListening(true)

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript
                onInput(transcript)
            }

            recognition.onend = () => setIsListening(false)

            recognition.onerror = (event) => {
                console.error("Speech recognition error", event.error)
                setIsListening(false)
            }

            recognitionRef.current = recognition
        }
    }, [onInput])

    const toggleListening = () => {
        if (!isSupported) {
            alert("Voice input is not supported in this browser.")
            return
        }

        if (isListening) {
            recognitionRef.current.stop()
        } else {
            recognitionRef.current.start()
        }
    }

    if (!isSupported) return null

    return (
        <button
            type="button"
            onClick={toggleListening}
            className={`
                p-2 rounded-full transition-all duration-300 flex items-center justify-center
                ${isListening
                    ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/20 ring-2 ring-red-500/30'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }
            `}
            title={isListening ? "Listening..." : "Click to speak"}
        >
            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
    )
}

export default VoiceInput
