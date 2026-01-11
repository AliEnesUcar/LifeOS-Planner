import { useState } from 'react'
import { Plus } from 'lucide-react'
import VoiceInput from '../common/VoiceInput'

const TodoInput = ({ onAdd }) => {
    const [text, setText] = useState('')
    const [priority, setPriority] = useState('medium')
    const [dueTime, setDueTime] = useState('')
    const [notes, setNotes] = useState('')
    const [isExpanded, setIsExpanded] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (text.trim()) {
            onAdd({ text: text.trim(), priority, dueTime, notes })
            setText('')
            setPriority('medium')
            setDueTime('')
            setNotes('')
            setIsExpanded(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className={`bg-secondary/30 border border-border rounded-xl transition-all duration-300 ${isExpanded ? 'p-4' : 'p-2'}`}>
            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onFocus={() => setIsExpanded(true)}
                        placeholder="Add a new task..."
                        className="w-full bg-secondary/50 border border-transparent rounded-lg pl-4 pr-12 py-3 placeholder-muted-foreground focus:outline-none focus:bg-card focus:border-primary/30 transition-all"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2">
                        <VoiceInput onInput={(val) => setText(prev => prev + (prev ? ' ' : '') + val)} />
                    </div>
                </div>
                {!isExpanded && (
                    <button
                        type="submit"
                        disabled={!text.trim()}
                        className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 disabled:opacity-50 transition-all"
                    >
                        <Plus size={20} />
                    </button>
                )}
            </div>

            {isExpanded && (
                <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2">
                    <div className="flex flex-wrap gap-4">
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="bg-card border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                        >
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                        </select>
                        <input
                            type="time"
                            value={dueTime}
                            onChange={(e) => setDueTime(e.target.value)}
                            className="bg-card border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                        />
                    </div>

                    <textarea
                        placeholder="Add notes..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full bg-card border border-border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none resize-none h-20"
                    />

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setIsExpanded(false)}
                            className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={!text.trim()}
                            className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90 disabled:opacity-50"
                        >
                            Add Task
                        </button>
                    </div>
                </div>
            )}
        </form>
    )
}

export default TodoInput
