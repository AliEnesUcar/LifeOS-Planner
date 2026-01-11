import { useRef, useEffect } from 'react'

const TimerDisplay = ({ timeLeft, totalTime, label }) => {
    const percentage = (timeLeft / totalTime) * 100
    const radius = 120
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    const minutes = Math.floor(timeLeft / 60)
    const seconds = timeLeft % 60
    const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`

    // Update document title with timer
    useEffect(() => {
        document.title = `${formattedTime} - ${label} | LifeOS`
        return () => document.title = 'LifeOS'
    }, [formattedTime, label])

    return (
        <div className="relative w-80 h-80 flex items-center justify-center">
            {/* Background Circle */}
            <svg className="transform -rotate-90 w-full h-full drop-shadow-2xl">
                <circle
                    className="text-secondary/30"
                    strokeWidth="12"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx="50%"
                    cy="50%"
                />
                {/* Progress Circle */}
                <circle
                    className="text-primary transition-all duration-1000 ease-linear"
                    strokeWidth="12"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx="50%"
                    cy="50%"
                />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-7xl font-mono font-bold tracking-tighter tabular-nums mb-2">
                    {formattedTime}
                </div>
                <div className="text-xl text-muted-foreground font-medium uppercase tracking-widest">
                    {label}
                </div>
            </div>
        </div>
    )
}

export default TimerDisplay
