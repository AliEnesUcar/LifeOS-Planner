import { Trash2, Gift } from 'lucide-react'

const BirthdayCard = ({ birthday, onDelete }) => {
    const date = new Date(birthday.date)
    const today = new Date()

    // Calculate next occurrence
    let nextBirthday = new Date(today.getFullYear(), date.getMonth(), date.getDate())
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1)
    }

    const diffTime = nextBirthday - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    const age = today.getFullYear() - date.getFullYear()
    const displayAge = nextBirthday.getFullYear() - date.getFullYear()

    const isToday = diffDays === 0

    return (
        <div className={`
      relative p-5 rounded-xl border flex items-center gap-4 transition-all group
      ${isToday
                ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-pink-500/50 shadow-lg shadow-pink-500/10'
                : 'bg-card border-border hover:border-primary/50'
            }
    `}>
            <div className={`
        w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold
        ${isToday ? 'bg-gradient-to-br from-pink-500 to-purple-500 text-white animate-pulse' : 'bg-secondary text-muted-foreground'}
      `}>
                {isToday ? <Gift size={24} /> : birthday.name.charAt(0)}
            </div>

            <div className="flex-1">
                <div className="flex justify-between">
                    <h3 className="font-semibold text-lg">{birthday.name}</h3>
                    <span className={`text-sm font-medium ${isToday ? 'text-pink-500' : 'text-muted-foreground'}`}>
                        {isToday ? 'Today!' : `${diffDays} days`}
                    </span>
                </div>
                <p className="text-sm text-muted-foreground">
                    Turning <span className="text-foreground font-medium">{displayAge}</span> on {date.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}
                </p>
            </div>

            <button
                onClick={() => onDelete(birthday.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-destructive transition-all"
            >
                <Trash2 size={18} />
            </button>
        </div>
    )
}

export default BirthdayCard
