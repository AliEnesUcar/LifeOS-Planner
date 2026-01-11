import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, format, isToday } from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const CalendarGrid = ({ currentDate, setCurrentDate, selectedDate, setSelectedDate, exams = [], specialDays = [], customEvents = [] }) => {
    const monthStart = startOfMonth(currentDate)
    const monthEnd = endOfMonth(monthStart)
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 })
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 })

    const days = eachDayOfInterval({ start: startDate, end: endDate })

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))

    return (
        <>
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                    {format(currentDate, 'MMMM yyyy')}
                </h2>
                <div className="flex gap-2">
                    <button onClick={prevMonth} className="p-2 hover:bg-secondary rounded-lg transition-colors"><ChevronLeft size={20} /></button>
                    <button onClick={nextMonth} className="p-2 hover:bg-secondary rounded-lg transition-colors"><ChevronRight size={20} /></button>
                </div>
            </div>

            <div className="grid grid-cols-7 h-full gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2 uppercase tracking-wider opacity-70">
                        {day}
                    </div>
                ))}

                {days.map((day, dayIdx) => {
                    // Check for events
                    const dayExams = exams.filter(e => isSameDay(new Date(e.date), day))
                    const daySpecial = specialDays.filter(s => {
                        // Simple recurring check for special days (ignoring year for now if needed, but new system uses full dates. 
                        // Let's assume user inputs a specific date for now, or we can handle recurring logic here.
                        // For "Birthday", it's recurring.
                        const d = new Date(s.date)
                        return d.getDate() === day.getDate() && d.getMonth() === day.getMonth()
                    })
                    const dayCustom = customEvents.filter(e => isSameDay(new Date(e.date), day))

                    const hasEvents = dayExams.length > 0 || daySpecial.length > 0 || dayCustom.length > 0

                    return (
                        <button
                            key={day.toString()}
                            onClick={() => setSelectedDate(day)}
                            className={`
                                relative flex flex-col items-center justify-start pt-2 rounded-xl transition-all border
                                ${!isSameMonth(day, monthStart) ? 'text-muted-foreground/30 border-transparent hover:bg-secondary/10' : 'text-foreground border-transparent hover:bg-secondary/30'}
                                ${isSameDay(day, selectedDate) ? 'bg-primary/10 border-primary/50 shadow-sm' : ''}
                                ${isToday(day) ? 'bg-secondary/50 font-bold' : ''}
                            `}
                        >
                            <span className={`
                                w-8 h-8 flex items-center justify-center rounded-full text-sm
                                ${isToday(day) ? 'bg-primary text-primary-foreground' : ''}
                            `}>
                                {format(day, 'd')}
                            </span>

                            <div className="flex gap-1 mt-1 justify-center flex-wrap px-2">
                                {/* Exam Dots */}
                                {dayExams.map((e, i) => (
                                    <div key={`ex-${i}`} className="w-1.5 h-1.5 rounded-full bg-red-500" title="Exam" />
                                ))}
                                {/* Special Day Dots */}
                                {daySpecial.map((s, i) => (
                                    <div key={`sp-${i}`} className="w-1.5 h-1.5 rounded-full bg-pink-500" title={s.type} />
                                ))}
                                {/* Custom Event Dots */}
                                {dayCustom.map((c, i) => (
                                    <div key={`cu-${i}`} className="w-1.5 h-1.5 rounded-full bg-blue-500" title="Event" />
                                ))}
                            </div>
                        </button>
                    )
                })
                }
            </div>
        </>
    )
}

export default CalendarGrid
