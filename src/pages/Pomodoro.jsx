import { useState, useEffect } from 'react'
import TimerDisplay from '../components/pomodoro/TimerDisplay'
import TimerControls from '../components/pomodoro/TimerControls'
import FocusMusic from '../components/pomodoro/FocusMusic'
import QuoteDisplay from '../components/pomodoro/QuoteDisplay'
import { Plus, X, Maximize2 } from 'lucide-react'

const DEFAULT_TIMES = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
}

const DEFAULT_LABELS = {
    focus: 'Focus Time',
    short: 'Short Break',
    long: 'Long Break'
}

const Pomodoro = () => {
    const [mode, setMode] = useState('focus')
    const [customPresets, setCustomPresets] = useState(() => {
        try {
            const saved = localStorage.getItem('lifeos-pomo-presets')
            return saved ? JSON.parse(saved) : []
        } catch (e) {
            console.error("Failed to parse presets", e)
            return []
        }
    })

    // Combine defaults and custom
    const allTimes = { ...DEFAULT_TIMES }
    const allLabels = { ...DEFAULT_LABELS }
    customPresets.forEach(p => {
        allTimes[p.id] = p.minutes * 60
        allLabels[p.id] = p.name
    })

    const [timeLeft, setTimeLeft] = useState(allTimes.focus)
    const [isRunning, setIsRunning] = useState(false)
    const [showPresetForm, setShowPresetForm] = useState(false)
    const [newPreset, setNewPreset] = useState({ name: '', minutes: '' })

    useEffect(() => {
        localStorage.setItem('lifeos-pomo-presets', JSON.stringify(customPresets))
    }, [customPresets])

    useEffect(() => {
        let interval = null
        if (isRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((time) => time - 1)
            }, 1000)
        } else if (timeLeft === 0) {
            setIsRunning(false)
            // Play sound here ideally
        }
        return () => clearInterval(interval)
    }, [isRunning, timeLeft])

    const handleModeChange = (newMode) => {
        setMode(newMode)
        setTimeLeft(allTimes[newMode])
        setIsRunning(false)
    }

    const toggleTimer = () => setIsRunning(!isRunning)

    const resetTimer = () => {
        setIsRunning(false)
        setTimeLeft(allTimes[mode])
    }

    const addPreset = (e) => {
        e.preventDefault()
        if (newPreset.name && newPreset.minutes) {
            const id = `custom_${Date.now()}`
            setCustomPresets([...customPresets, { id, ...newPreset }])
            setNewPreset({ name: '', minutes: '' })
            setShowPresetForm(false)
        }
    }

    const deletePreset = (id) => {
        setCustomPresets(customPresets.filter(p => p.id !== id))
        if (mode === id) handleModeChange('focus')
    }

    const [isZenMode, setIsZenMode] = useState(false)

    // Zen Mode Keyboard Shortcut (Escape to exit)
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isZenMode) {
                setIsZenMode(false)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isZenMode])

    return (
        <div className={`transition-all duration-500 ${isZenMode ? '' : 'h-[calc(100vh-8rem)] flex flex-col items-center justify-center space-y-10 animate-in zoom-in-95 relative'}`}>

            {/* Zen Mode Overlay */}
            {isZenMode && (
                <div className="fixed inset-0 z-[100] bg-background text-foreground flex flex-col items-center justify-center animate-in fade-in duration-500">
                    <div className="absolute top-8 right-8">
                        <button
                            onClick={() => setIsZenMode(false)}
                            className="text-muted-foreground hover:text-foreground flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 hover:bg-secondary/50 transition-all font-medium text-sm"
                        >
                            <X size={16} /> Exit Zen Mode
                        </button>
                    </div>

                    <div className="w-full max-w-4xl flex flex-col items-center justify-between min-h-[80vh]">
                        <div className="flex-1 flex items-center w-full">
                            <QuoteDisplay />
                        </div>

                        <div className="flex-2 transform scale-125 mb-10">
                            <TimerDisplay
                                timeLeft={timeLeft}
                                totalTime={allTimes[mode]}
                                label={allLabels[mode]}
                            />
                        </div>

                        <div className="flex-1 flex flex-col items-center justify-end w-full gap-8">
                            <TimerControls
                                isRunning={isRunning}
                                onToggle={toggleTimer}
                                onReset={resetTimer}
                                mode={mode}
                                onModeChange={handleModeChange}
                                customPresets={customPresets}
                                onDeletePreset={deletePreset}
                                isZen={true}
                            />
                            {/* Removed FocusMusic */}
                        </div>
                    </div>
                </div>
            )}

            {/* Standard Mode Content */}
            {!isZenMode && (
                <>
                    <div className="absolute top-0 right-0">
                        <button
                            onClick={() => setIsZenMode(true)}
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors px-3 py-1.5 rounded-lg hover:bg-secondary/50"
                        >
                            <Maximize2 size={16} /> Enter Zen Mode
                        </button>
                    </div>

                    <TimerDisplay
                        timeLeft={timeLeft}
                        totalTime={allTimes[mode]}
                        label={allLabels[mode]}
                    />

                    <div className="space-y-8 flex flex-col items-center w-full max-w-2xl">
                        <TimerControls
                            isRunning={isRunning}
                            onToggle={toggleTimer}
                            onReset={resetTimer}
                            mode={mode}
                            onModeChange={handleModeChange}
                            customPresets={customPresets}
                            onDeletePreset={deletePreset}
                        />

                        <div className="flex items-center gap-4">
                            {/* FocusMusic removed */}
                            <button
                                onClick={() => setShowPresetForm(true)}
                                className="text-sm text-primary hover:underline flex items-center gap-1"
                            >
                                <Plus size={14} /> Custom Timer
                            </button>
                        </div>

                    </div>
                </>
            )}

            {showPresetForm && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 rounded-2xl">
                    <form onSubmit={addPreset} className="bg-card border border-border p-6 rounded-2xl shadow-xl w-80 space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold">New Timer</h3>
                            <button type="button" onClick={() => setShowPresetForm(false)}><X size={18} /></button>
                        </div>
                        <input
                            placeholder="Name (e.g. Deep Reading)"
                            className="input-field w-full bg-secondary/50 px-3 py-2 rounded-lg outline-none"
                            value={newPreset.name}
                            onChange={e => setNewPreset({ ...newPreset, name: e.target.value })}
                            required
                        />
                        <input
                            type="number"
                            placeholder="Duration (minutes)"
                            className="input-field w-full bg-secondary/50 px-3 py-2 rounded-lg outline-none"
                            value={newPreset.minutes}
                            onChange={e => setNewPreset({ ...newPreset, minutes: e.target.value })}
                            required
                        />
                        <button type="submit" className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium">
                            Create
                        </button>
                    </form>
                </div>
            )}
        </div>
    )
}

export default Pomodoro
