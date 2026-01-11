import { Play, Pause, RotateCcw, Coffee, Brain, Armchair, Trash2 } from 'lucide-react'

const TimerControls = ({ isRunning, onToggle, onReset, mode, onModeChange, customPresets = [], onDeletePreset }) => {
    const defaultModes = [
        { id: 'focus', label: 'Focus', icon: Brain },
        { id: 'short', label: 'Short', icon: Coffee },
        { id: 'long', label: 'Long', icon: Armchair },
    ]

    return (
        <div className="space-y-8 flex flex-col items-center w-full">
            {/* Mode Toggles */}
            <div className="flex flex-wrap justify-center gap-2 p-1 w-full max-w-4xl">
                {defaultModes.map((m) => {
                    const Icon = m.icon
                    return (
                        <button
                            key={m.id}
                            onClick={() => onModeChange(m.id)}
                            className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all text-sm
                ${mode === m.id
                                    ? 'bg-primary text-primary-foreground shadow-sm scale-105'
                                    : 'bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary'
                                }
              `}
                        >
                            <Icon size={16} />
                            {m.label}
                        </button>
                    )
                })}
                {customPresets.map((preset) => (
                    <div key={preset.id} className="group relative">
                        <button
                            onClick={() => onModeChange(preset.id)}
                            className={`
                        px-4 py-2 rounded-lg font-medium transition-all text-sm
                        ${mode === preset.id
                                    ? 'bg-primary text-primary-foreground shadow-sm scale-105'
                                    : 'bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary'
                                }
                    `}
                        >
                            {preset.name} ({preset.minutes}m)
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onDeletePreset(preset.id) }}
                            className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm scale-75 hover:scale-100"
                        >
                            <Trash2 size={12} />
                        </button>
                    </div>
                ))}
            </div>

            {/* Main Controls */}
            <div className="flex items-center gap-6">
                <button
                    onClick={onToggle}
                    className={`
            w-20 h-20 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-xl
            ${isRunning
                            ? 'bg-secondary text-foreground hover:bg-secondary/80'
                            : 'bg-primary text-primary-foreground hover:bg-primary/90'
                        }
          `}
                >
                    {isRunning ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                </button>

                <button
                    onClick={onReset}
                    className="w-14 h-14 rounded-full bg-secondary/30 text-muted-foreground flex items-center justify-center hover:bg-secondary/50 hover:text-foreground transition-all active:rotate-180 duration-500"
                    title="Reset Timer"
                >
                    <RotateCcw size={24} />
                </button>
            </div>
        </div>
    )
}

export default TimerControls
