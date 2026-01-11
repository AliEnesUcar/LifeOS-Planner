import { useState } from 'react'
import { Plus } from 'lucide-react'

const AddHabitForm = ({ onAdd, onCancel }) => {
    const [name, setName] = useState('')
    const [target, setTarget] = useState('')
    const [unit, setUnit] = useState('')
    const [emoji, setEmoji] = useState('✨')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (name && target && unit) {
            onAdd({ name, target: parseInt(target), unit, emoji })
            setName('')
            setTarget('')
            setUnit('')
            setEmoji('✨')
        }
    }

    return (
        <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-secondary/30 border border-border space-y-4 mb-8 animate-in fade-in slide-in-from-top-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Habit Name</label>
                    <input
                        type="text"
                        placeholder="e.g. Drink Water"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-card border border-border rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Daily Target</label>
                    <input
                        type="number"
                        placeholder="e.g. 8"
                        value={target}
                        onChange={(e) => setTarget(e.target.value)}
                        className="w-full bg-card border border-border rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Unit</label>
                        <input
                            type="text"
                            placeholder="cups"
                            value={unit}
                            onChange={(e) => setUnit(e.target.value)}
                            className="w-full bg-card border border-border rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary/20 outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Emoji</label>
                        <input
                            type="text"
                            placeholder="💧"
                            value={emoji}
                            onChange={(e) => setEmoji(e.target.value)}
                            className="w-full bg-card border border-border rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary/20 outline-none text-center text-lg"
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-all custom-shadow"
                >
                    <Plus size={18} />
                    Create Habit
                </button>
            </div>
        </form>
    )
}

export default AddHabitForm
