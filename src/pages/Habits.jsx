import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import HabitCard from '../components/habits/HabitCard'
import AddHabitForm from '../components/habits/AddHabitForm'
import HabitStats from '../components/habits/HabitStats'
import { Plus } from 'lucide-react'

const Habits = () => {
    const [habits, setHabits] = useState([])
    const [showForm, setShowForm] = useState(false)
    const { user } = useAuth()
    const [loading, setLoading] = useState(true)

    const fetchHabits = async () => {
        if (!user) return
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('habits')
                .select('*')
                .order('created_at', { ascending: true })
            if (error) throw error

            // Map DB schema to UI schema
            const mappedHabits = data.map(h => {
                const history = Array.isArray(h.history) ? h.history : []
                // Calculate today's progress based on history entries for today
                const todayStr = new Date().toISOString().split('T')[0]
                const todayCount = history.filter(dateStr => dateStr.startsWith(todayStr)).length

                return {
                    ...h,
                    target: h.goal, // Map goal -> target
                    current: todayCount, // Map calculated -> current
                    history: history
                }
            })
            setHabits(mappedHabits)
        } catch (error) {
            console.error('Error fetching habits:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchHabits()
    }, [user])

    const addHabit = async (newHabit) => {
        try {
            const habitToAdd = {
                user_id: user.id,
                name: newHabit.name,
                goal: newHabit.target,
                unit: newHabit.unit,
                emoji: newHabit.emoji,
                streak: 0,
                history: [] // JSONB
            }
            const { data, error } = await supabase.from('habits').insert([habitToAdd]).select()
            if (error) throw error

            const mappedNew = {
                ...data[0],
                target: data[0].goal,
                current: 0,
                history: []
            }
            setHabits([...habits, mappedNew])
            setShowForm(false)
        } catch (error) {
            console.error('Error adding habit:', error)
        }
    }

    const deleteHabit = async (id) => {
        try {
            const { error } = await supabase.from('habits').delete().eq('id', id)
            if (error) throw error
            setHabits(habits.filter(h => h.id !== id))
        } catch (error) {
            console.error('Error deleting habit:', error)
        }
    }

    const incrementHabit = async (id) => {
        const habit = habits.find(h => h.id === id)
        if (!habit) return

        const newCurrent = habit.current + 1
        const nowIso = new Date().toISOString()
        const newHistory = [...habit.history, nowIso]

        // Optimistic update
        setHabits(habits.map(h => h.id === id ? { ...h, current: newCurrent, history: newHistory } : h))

        try {
            const { error } = await supabase
                .from('habits')
                .update({ history: newHistory }) // Only updating history, trigger/logic could handle streak later
                .eq('id', id)

            if (error) {
                console.error('Error updating habit:', error)
                // Revert if error? For now just log.
            }
        } catch (error) {
            console.error('Error updating habit:', error)
        }
    }

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                        Habit Tracker
                    </h2>
                    <p className="text-muted-foreground">Build better habits, one day at a time.</p>
                </div>

                {!showForm && (
                    <button
                        onClick={() => setShowForm(true)}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
                    >
                        <Plus size={18} />
                        New Habit
                    </button>
                )}
            </div>

            {showForm && (
                <AddHabitForm onAdd={addHabit} onCancel={() => setShowForm(false)} />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {habits.map(habit => (
                    <HabitCard
                        key={habit.id}
                        habit={habit}
                        onIncrement={incrementHabit}
                        onDelete={deleteHabit}
                    />
                ))}
            </div>

            {habits.length === 0 && !showForm && (
                <div className="text-center py-20 text-muted-foreground bg-secondary/20 rounded-2xl border border-dashed border-border">
                    <p className="text-lg">No habits tracked yet.</p>
                    <p className="text-sm">Click "New Habit" to get started!</p>
                </div>
            )}

            <HabitStats habits={habits} />
        </div>
    )
}

export default Habits
