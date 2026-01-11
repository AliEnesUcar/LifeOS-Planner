import { useState, useEffect } from 'react'
import { Zap } from 'lucide-react'

const EnergyWidget = () => {
    const [energy, setEnergy] = useState(() => {
        const today = new Date().toISOString().split('T')[0]
        const saved = localStorage.getItem('lifeos-energy')
        if (saved) {
            const parsed = JSON.parse(saved)
            if (parsed.date === today) return parsed.value
        }
        return 7 // Default average energy
    })

    const [history, setHistory] = useState([])

    useEffect(() => {
        const today = new Date().toISOString().split('T')[0]
        localStorage.setItem('lifeos-energy', JSON.stringify({ date: today, value: energy }))

        // In a real app, we'd fetch historical data here to draw a trend line
        // Simulating history based on current value for visual effect
        const simHistory = Array.from({ length: 7 }, (_, i) => Math.max(2, Math.min(10, energy + (Math.random() * 4 - 2))))
        setHistory(simHistory)
    }, [energy])

    const getColor = (val) => {
        if (val >= 8) return 'text-green-500'
        if (val >= 5) return 'text-yellow-500'
        return 'text-red-500'
    }

    return (
        <div className="bg-card border border-border/50 p-6 rounded-2xl shadow-sm flex flex-col justify-between h-full">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-yellow-500/10 text-yellow-500 rounded-lg">
                        <Zap size={20} fill="currentColor" />
                    </div>
                    <h3 className="font-semibold">Energy Level</h3>
                </div>
                <span className={`text-2xl font-bold ${getColor(energy)}`}>{energy}/10</span>
            </div>

            <div className="space-y-4">
                <input
                    type="range"
                    min="1"
                    max="10"
                    value={energy}
                    onChange={(e) => setEnergy(parseInt(e.target.value))}
                    className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-yellow-500"
                />

                <div className="flex items-end justify-between h-10 gap-1 opacity-50">
                    {history.map((h, i) => (
                        <div
                            key={i}
                            style={{ height: `${h * 10}%` }}
                            className={`w-full rounded-sm ${i === 6 ? 'bg-yellow-500' : 'bg-secondary'}`}
                        ></div>
                    ))}
                </div>
            </div>

            <p className="text-xs text-muted-foreground mt-4">
                Log your daily energy to track peak productivity hours.
            </p>
        </div>
    )
}

export default EnergyWidget
