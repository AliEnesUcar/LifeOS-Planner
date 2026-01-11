import { Calendar as CalendarIcon, Clock } from 'lucide-react'

const ExamCard = ({ exam, onDelete }) => {
    const date = new Date(exam.date)
    const today = new Date()
    const diffTime = date - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    const isUrgent = diffDays <= 3 && diffDays >= 0
    const isPast = diffDays < 0

    return (
        <div className={`
      relative p-6 rounded-2xl border bg-card transition-all hover:shadow-lg group
      ${isUrgent ? 'border-amber-500/50 hover:border-amber-500 shadow-amber-500/10' : 'border-border hover:border-primary/50'}
      ${isPast ? 'opacity-60 grayscale' : ''}
    `}>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <span className={`
            px-3 py-1 rounded-full text-xs font-medium mb-2 inline-block
            ${isUrgent ? 'bg-amber-500/10 text-amber-500' : 'bg-primary/10 text-primary'}
          `}>
                        {exam.course}
                    </span>
                    <h3 className="text-xl font-bold">{exam.title}</h3>
                </div>
                <div className={`text-2xl font-bold ${isUrgent ? 'text-amber-500' : 'text-muted-foreground'}`}>
                    {isPast ? 'Done' : `${diffDays}d`}
                </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                    <CalendarIcon size={14} />
                    {date.toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1.5">
                    <Clock size={14} />
                    {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>

            <button
                onClick={() => onDelete(exam.id)}
                className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 text-xs font-medium text-destructive hover:underline transition-opacity"
            >
                Remove
            </button>
        </div>
    )
}

export default ExamCard
