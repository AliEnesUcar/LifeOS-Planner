import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import SpecialDayCard from '../components/special-days/SpecialDayCard'
import { Plus } from 'lucide-react'

const TYPES = ['Birthday', 'Wedding', 'Holiday', 'Anniversary', 'Other']

const SpecialDays = () => {
    const { user } = useAuth()
    const [days, setDays] = useState([])
    const [showForm, setShowForm] = useState(false)
    const [newDay, setNewDay] = useState({ title: '', date: '', type: 'Other', notes: '' })
    const [loading, setLoading] = useState(true)

    const fetchDays = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('special_days')
                .select('*')
                .order('date', { ascending: true })

            if (error) throw error
            setDays(data)
        } catch (error) {
            console.error('Error fetching special days:', error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (user) fetchDays()
    }, [user])

    const addDay = async (e) => {
        e.preventDefault()
        if (newDay.title && newDay.date) {
            try {
                const dayToAdd = {
                    user_id: user.id,
                    name: newDay.title,
                    date: newDay.date,
                    category: newDay.type
                }

                const { data, error } = await supabase
                    .from('special_days')
                    .insert([dayToAdd])
                    .select()

                if (error) throw error
                setDays([...days, data[0]])
                setNewDay({ title: '', date: '', type: 'Other', notes: '' })
                setShowForm(false)
            } catch (error) {
                console.error('Error adding day:', error.message)
            }
        }
    }

    const deleteDay = async (id) => {
        try {
            const { error } = await supabase
                .from('special_days')
                .delete()
                .eq('id', id)

            if (error) throw error
            setDays(days.filter(d => d.id !== id))
        } catch (error) {
            console.error('Error deleting day:', error.message)
        }
    }

    // Logic to sort by "Upcoming" (circular year)
    const sortedDays = [...days].sort((a, b) => {
        const today = new Date()
        const getNextDate = (dateStr) => {
            const d = new Date(dateStr)
            let next = new Date(today.getFullYear(), d.getMonth(), d.getDate())
            if (next < today) next.setFullYear(today.getFullYear() + 1)
            return next
        }
        return getNextDate(a.date) - getNextDate(b.date)
    })

    if (loading) return <div className="text-center p-10">Loading special days...</div>

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent">
                        Special Days
                    </h2>
                    <p className="text-muted-foreground">Detailed tracking for all your important dates.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-all custom-shadow"
                >
                    <Plus size={18} />
                    Add Event
                </button>
            </div>

            {showForm && (
                <form onSubmit={addDay} className="p-6 rounded-2xl bg-secondary/30 border border-border grid gap-4 md:grid-cols-4 animate-in fade-in slide-in-from-top-4">
                    <div className="md:col-span-2 space-y-1">
                        <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Event Title</label>
                        <input
                            placeholder="e.g. Sarah's Wedding"
                            className="input-field w-full bg-card px-4 py-2 rounded-lg border border-border"
                            value={newDay.title}
                            onChange={e => setNewDay({ ...newDay, title: e.target.value })}
                            required
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Date</label>
                        <input
                            type="date"
                            className="input-field w-full bg-card px-4 py-2 rounded-lg border border-border text-foreground"
                            value={newDay.date}
                            onChange={e => setNewDay({ ...newDay, date: e.target.value })}
                            required
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Type</label>
                        <select
                            className="input-field w-full bg-card px-4 py-2 rounded-lg border border-border"
                            value={newDay.type}
                            onChange={e => setNewDay({ ...newDay, type: e.target.value })}
                        >
                            {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>

                    <div className="md:col-span-4 space-y-1">
                        <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Notes (Optional)</label>
                        <textarea
                            placeholder="Gift ideas, location details, etc."
                            className="input-field w-full bg-card px-4 py-2 rounded-lg border border-border h-20 resize-none"
                            value={newDay.notes}
                            onChange={e => setNewDay({ ...newDay, notes: e.target.value })}
                        />
                    </div>

                    <div className="md:col-span-4 flex justify-end">
                        <button type="submit" className="bg-primary text-primary-foreground px-8 py-2 rounded-lg font-medium hover:bg-primary/90">
                            Save Event
                        </button>
                    </div>
                </form>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {sortedDays.map(day => (
                    <SpecialDayCard key={day.id} day={{ ...day, title: day.name, type: day.category }} onDelete={deleteDay} />
                ))}

                {days.length === 0 && !showForm && (
                    <div className="col-span-full text-center py-20 text-muted-foreground bg-secondary/20 rounded-2xl border border-dashed border-border">
                        No special days saved yet. Start planning! 🎉
                    </div>
                )}
            </div>
        </div>
    )
}

export default SpecialDays
