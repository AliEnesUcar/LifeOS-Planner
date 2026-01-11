import { Trash2, Calendar, FileText } from 'lucide-react'

const SpecialDayCard = ({ day, onDelete }) => {
    const date = new Date(day.date)
    const today = new Date()

    // Calculate next occurrence
    let nextDate = new Date(today.getFullYear(), date.getMonth(), date.getDate())
    if (nextDate < today) {
        nextDate.setFullYear(today.getFullYear() + 1)
    }

    const diffTime = nextDate - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    const isToday = diffDays === 0

    return (
        <div className={`
      relative p-5 rounded-xl border transition-all group overflow-hidden
      ${isToday
                ? 'bg-gradient-to-r from-pink-500/10 to-rose-500/10 border-pink-500/50 shadow-lg shadow-pink-500/5'
                : 'bg-card border-border hover:border-primary/50 hover:shadow-md'
            }
    `}>
            <div className="flex justify-between items-start mb-2">
                <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-muted-foreground opacity-70">
                        {day.type}
                    </span>
                    <h3 className="font-bold text-lg leading-tight mt-1">{day.title}</h3>
                </div>
                <div className={`
          text-sm font-medium px-2 py-1 rounded-md
          ${isToday ? 'bg-pink-500 text-white animate-pulse' : 'bg-secondary text-muted-foreground'}
        `}>
                    {isToday ? 'Today!' : `${diffDays} days`}
                </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <Calendar size={14} />
                <span>{date.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>

            {day.notes && (
                <div className="bg-secondary/30 p-3 rounded-lg text-sm text-foreground/80 flex gap-2 items-start mt-2">
                    <FileText size={14} className="mt-0.5 shrink-0 opacity-50" />
                    <p className="line-clamp-2">{day.notes}</p>
                </div>
            )}

            <button
                onClick={() => onDelete(day.id)}
                className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-destructive transition-all bg-card/80 backdrop-blur-sm rounded-lg"
            >
                <Trash2 size={16} />
            </button>
        </div>
    )
}

export default SpecialDayCard
