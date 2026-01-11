import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import CalendarGrid from '../components/calendar/CalendarGrid'
import EventList from '../components/calendar/EventList'
import { Plus, X } from 'lucide-react'

const Calendar = () => {
    const { user } = useAuth()
    const [currentDate, setCurrentDate] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState(new Date())

    const [exams, setExams] = useState([]) // We might need to migrate Exams later or keep local for now if not requested
    const [specialDays, setSpecialDays] = useState([])
    const [customEvents, setCustomEvents] = useState([])

    const [showEventForm, setShowEventForm] = useState(false)
    const [newEvent, setNewEvent] = useState({ title: '', time: '' })

    const fetchCalendarData = async () => {
        try {
            // Fetch Special Days
            const { data: specialDaysData } = await supabase.from('special_days').select('*')
            if (specialDaysData) setSpecialDays(specialDaysData)

            // Fetch Custom Events
            const { data: eventsData } = await supabase.from('events').select('*')
            if (eventsData) setCustomEvents(eventsData)

            // Exams - For now, keeping local or if we had a table. 
            // The prompt asked for "To-do, Calendar, Special Days". 
            // Let's assume Exams are part of "Study" which wasn't explicitly requested to migrate, 
            // but for a complete app it should be. For now, let's just leave exams local or empty to avoid errors 
            // if we didn't make a table. Let's try to keep it compatible with previous local storage if possible, 
            // or just set to empty if migration isn't done.
            // A better approach: Read exams from localStorage for now to not lose them, or ignore.
            const localExams = JSON.parse(localStorage.getItem('lifeos-exams') || '[]')
            setExams(localExams)

        } catch (error) {
            console.error('Error fetching calendar data:', error)
        }
    }

    useEffect(() => {
        if (user) fetchCalendarData()
    }, [user])

    const handleAddEvent = async (e) => {
        e.preventDefault()
        if (newEvent.title) {
            try {
                const eventToAdd = {
                    user_id: user.id,
                    title: newEvent.title,
                    date: selectedDate.toISOString().split('T')[0],
                    time: newEvent.time
                }

                const { data, error } = await supabase
                    .from('events')
                    .insert([eventToAdd])
                    .select()

                if (error) throw error
                setCustomEvents([...customEvents, data[0]])
                setNewEvent({ title: '', time: '' })
                setShowEventForm(false)
            } catch (error) {
                console.error("Error adding event:", error)
                alert("Error adding event: " + error.message)
            }
        }
    }

    const deleteCustomEvent = async (id) => {
        try {
            const { error } = await supabase
                .from('events')
                .delete()
                .eq('id', id)

            if (error) throw error
            setCustomEvents(customEvents.filter(e => e.id !== id))
        } catch (error) {
            console.error("Error deleting event:", error)
        }
    }

    return (
        <div className="flex h-[calc(100vh-6rem)] gap-6 overflow-hidden">
            <div className="flex-1 bg-card rounded-3xl border border-border shadow-sm p-6 flex flex-col relative">
                <CalendarGrid
                    currentDate={currentDate}
                    setCurrentDate={setCurrentDate}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                    exams={exams}
                    specialDays={specialDays} // Now coming from DB
                    customEvents={customEvents} // Now coming from DB
                />
            </div>

            <div className="w-80 bg-card rounded-3xl border border-border shadow-sm flex flex-col overflow-hidden">
                <div className="p-6 border-b border-border bg-secondary/10 flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold">{selectedDate.toLocaleDateString(undefined, { weekday: 'long' })}</h2>
                        <p className="text-muted-foreground">{selectedDate.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}</p>
                    </div>
                </div>

                <div className="p-4 border-b border-border">
                    {!showEventForm ? (
                        <button
                            onClick={() => setShowEventForm(true)}
                            className="w-full py-2 bg-secondary/50 hover:bg-secondary text-primary rounded-xl font-medium transition-all flex items-center justify-center gap-2"
                        >
                            <Plus size={18} /> Add Event
                        </button>
                    ) : (
                        <form onSubmit={handleAddEvent} className="space-y-3 bg-secondary/30 p-3 rounded-xl animate-in fade-in slide-in-from-top-2">
                            <div className="flex justify-between items-center">
                                <span className="text-xs font-bold uppercase text-muted-foreground">New Event</span>
                                <button type="button" onClick={() => setShowEventForm(false)} className="text-muted-foreground hover:text-foreground"><X size={14} /></button>
                            </div>
                            <input
                                placeholder="Event Title"
                                className="input-field w-full bg-card px-3 py-1.5 rounded-lg text-sm"
                                value={newEvent.title}
                                onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                                autoFocus
                            />
                            <input
                                type="time"
                                className="input-field w-full bg-card px-3 py-1.5 rounded-lg text-sm"
                                value={newEvent.time}
                                onChange={e => setNewEvent({ ...newEvent, time: e.target.value })}
                            />
                            <button type="submit" className="w-full bg-primary text-primary-foreground py-1.5 rounded-lg text-sm font-medium">Add</button>
                        </form>
                    )}
                </div>

                <EventList
                    date={selectedDate}
                    exams={exams}
                    specialDays={specialDays.map(d => ({ ...d, name: d.name || d.title }))} // Handle potential schema mismatch if names differ
                    customEvents={customEvents}
                    onDeleteCustom={deleteCustomEvent}
                />
            </div>
        </div>
    )
}

export default Calendar
