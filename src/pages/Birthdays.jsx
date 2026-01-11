import { useState, useEffect } from 'react'
import BirthdayCard from '../components/birthdays/BirthdayCard'
import { Plus } from 'lucide-react'

const Birthdays = () => {
    const [birthdays, setBirthdays] = useState(() => {
        const saved = localStorage.getItem('lifeos-birthdays')
        return saved ? JSON.parse(saved) : []
    })
    const [showForm, setShowForm] = useState(false)
    const [newBday, setNewBday] = useState({ name: '', date: '' })

    useEffect(() => {
        localStorage.setItem('lifeos-birthdays', JSON.stringify(birthdays))
    }, [birthdays])

    const addBirthday = (e) => {
        e.preventDefault()
        if (newBday.name && newBday.date) {
            setBirthdays([...birthdays, { ...newBday, id: Date.now() }])
            setNewBday({ name: '', date: '' })
            setShowForm(false)
        }
    }

    const deleteBirthday = (id) => {
        setBirthdays(birthdays.filter(b => b.id !== id))
    }

    // Sort by days remaining
    const sortedBirthdays = [...birthdays].sort((a, b) => {
        const today = new Date()
        const getNextDate = (dateStr) => {
            const d = new Date(dateStr)
            let next = new Date(today.getFullYear(), d.getMonth(), d.getDate())
            if (next < today) next.setFullYear(today.getFullYear() + 1)
            return next
        }
        return getNextDate(a.date) - getNextDate(b.date)
    })

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                        Birthday Reminders
                    </h2>
                    <p className="text-muted-foreground">Never forget a special day.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-all custom-shadow"
                >
                    <Plus size={18} />
                    Add Birthday
                </button>
            </div>

            {showForm && (
                <form onSubmit={addBirthday} className="p-6 rounded-2xl bg-secondary/30 border border-border grid gap-4 md:grid-cols-3 animate-in fade-in slide-in-from-top-4">
                    <input
                        placeholder="Name"
                        className="input-field bg-card px-4 py-2 rounded-lg border border-border"
                        value={newBday.name}
                        onChange={e => setNewBday({ ...newBday, name: e.target.value })}
                        required
                    />
                    <input
                        type="date"
                        className="input-field bg-card px-4 py-2 rounded-lg border border-border text-foreground"
                        value={newBday.date}
                        onChange={e => setNewBday({ ...newBday, date: e.target.value })}
                        required
                    />
                    <button type="submit" className="bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90">
                        Save
                    </button>
                </form>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                {sortedBirthdays.map(bday => (
                    <BirthdayCard key={bday.id} birthday={bday} onDelete={deleteBirthday} />
                ))}

                {birthdays.length === 0 && !showForm && (
                    <div className="col-span-full text-center py-20 text-muted-foreground bg-secondary/20 rounded-2xl border border-dashed border-border">
                        No birthdays saved. Add your friends and family! 🎂
                    </div>
                )}
            </div>
        </div>
    )
}

export default Birthdays
