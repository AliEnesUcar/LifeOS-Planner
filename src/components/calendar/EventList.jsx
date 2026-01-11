import { Clock, GraduationCap, Gift, Calendar, Trash2 } from 'lucide-react'

const EventList = ({ date, exams = [], specialDays = [], customEvents = [], onDeleteCustom }) => {

    // Filter events for this date
    const todaysExams = exams.filter(e => {
        const d = new Date(e.date)
        return d.getDate() === date.getDate() &&
            d.getMonth() === date.getMonth() &&
            d.getFullYear() === date.getFullYear()
    })

    const todaysSpecial = specialDays.filter(s => {
        const d = new Date(s.date)
        return d.getDate() === date.getDate() &&
            d.getMonth() === date.getMonth()
        // Intentionally ignoring year for recurring special days
    })

    const todaysCustom = customEvents.filter(e => {
        const d = new Date(e.date)
        return d.getDate() === date.getDate() &&
            d.getMonth() === date.getMonth() &&
            d.getFullYear() === date.getFullYear()
    })

    const hasEvents = todaysExams.length > 0 || todaysSpecial.length > 0 || todaysCustom.length > 0

    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {!hasEvents && (
                <div className="text-center text-muted-foreground py-10 opacity-60">
                    <p>No events for this day.</p>
                </div>
            )}

            {/* Special Days */}
            {todaysSpecial.map(day => (
                <div key={day.id} className="bg-pink-500/10 border border-pink-500/20 p-3 rounded-xl flex items-start gap-3">
                    <div className="p-2 bg-pink-500/20 rounded-lg text-pink-500">
                        <Gift size={18} />
                    </div>
                    <div>
                        <h4 className="font-bold text-pink-500">{day.title}</h4>
                        <span className="text-xs uppercase font-bold text-pink-500/70">{day.type}</span>
                        {day.notes && <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{day.notes}</p>}
                    </div>
                </div>
            ))}

            {/* Exams */}
            {todaysExams.map(exam => (
                <div key={exam.id} className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl flex items-start gap-3">
                    <div className="p-2 bg-red-500/20 rounded-lg text-red-500">
                        <GraduationCap size={18} />
                    </div>
                    <div>
                        <h4 className="font-bold text-red-500">{exam.course}</h4>
                        <div className="flex items-center gap-2 text-xs text-red-400 mt-1">
                            <Clock size={12} />
                            <span>{exam.time}</span>
                        </div>
                    </div>
                </div>
            ))}

            {/* Custom Events */}
            {todaysCustom.map(event => (
                <div key={event.id} className="group relative bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl flex items-start gap-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg text-blue-500">
                        <Calendar size={18} />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-blue-500">{event.title}</h4>
                        {event.time && (
                            <div className="flex items-center gap-2 text-xs text-blue-400 mt-1">
                                <Clock size={12} />
                                <span>{event.time}</span>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={() => onDeleteCustom(event.id)}
                        className="opacity-0 group-hover:opacity-100 text-blue-500/50 hover:text-red-500 transition-colors p-1"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            ))}
        </div>
    )
}

export default EventList
