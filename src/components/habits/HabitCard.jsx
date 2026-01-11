import { Trash2 } from 'lucide-react'

const HabitCard = ({ habit, onIncrement, onDelete }) => {
    const percentage = Math.min((habit.current / habit.target) * 100, 100)
    const isCompleted = habit.current >= habit.target

    // SVG parameters for circle
    const radius = 30
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    return (
        <div className={`
      relative p-6 rounded-2xl border transition-all duration-300 group
      ${isCompleted
                ? 'bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30'
                : 'bg-card border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5'
            }
    `}>
            <button
                onClick={() => onDelete(habit.id)}
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
            >
                <Trash2 size={16} />
            </button>

            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                        <span className="text-2xl">{habit.emoji || '✨'}</span>
                        {habit.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                        Target: {habit.target} {habit.unit}
                    </p>
                </div>

                {/* Circular Progress */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                    <svg className="transform -rotate-90 w-20 h-20">
                        <circle
                            className="text-secondary"
                            strokeWidth="6"
                            stroke="currentColor"
                            fill="transparent"
                            r={radius}
                            cx="40"
                            cy="40"
                        />
                        <circle
                            className={`transition-all duration-1000 ease-out ${percentage > 100 ? 'text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]' : (isCompleted ? 'text-green-500' : 'text-primary')}`}
                            strokeWidth="6"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="transparent"
                            r={radius}
                            cx="40"
                            cy="40"
                        />
                        <text
                            x="50%"
                            y="50%"
                            dy=".3em"
                            textAnchor="middle"
                            className={`font-bold text-xl ${percentage > 100 ? 'fill-yellow-500' : 'fill-foreground'}`}
                            transform="rotate(90 40 40)" // Counter-rotate text to be upright
                        >
                            {Math.round(percentage)}%
                        </text>
                    </svg>
                </div>
            </div>

            <div className="flex items-center justify-between mt-2">
                <div className="text-2xl font-bold font-mono">
                    {habit.current} <span className="text-sm text-muted-foreground font-sans font-normal">/ {habit.target}</span>
                </div>

                <button
                    onClick={() => onIncrement(habit.id)}
                    className={`
          flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 shadow-md transform active:scale-95
          ${isCompleted
                            ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white animate-pulse hover:scale-110'
                            : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105'
                        }
        `}
                >
                    <span className="text-xl font-bold">{isCompleted ? '+' : '+'}</span>
                </button>
            </div>
        </div>
    )
}

export default HabitCard
