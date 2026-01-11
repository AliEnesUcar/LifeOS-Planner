import { useState, useEffect } from 'react'
import { FileText, Save } from 'lucide-react'

const StudyNotes = () => {
    const [notes, setNotes] = useState(() => {
        return localStorage.getItem('lifeos-study-notes') || ''
    })
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (notes !== localStorage.getItem('lifeos-study-notes')) {
                setIsSaving(true)
                localStorage.setItem('lifeos-study-notes', notes)
                setTimeout(() => setIsSaving(false), 800)
            }
        }, 1000)

        return () => clearTimeout(timeout)
    }, [notes])

    return (
        <div className="bg-card border border-border rounded-xl p-4 h-full flex flex-col shadow-sm">
            <div className="flex items-center justify-between mb-3 border-b border-border/50 pb-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <FileText size={18} />
                    <h3 className="font-semibold text-foreground">Quick Notes</h3>
                </div>
                {isSaving && <span className="text-xs text-primary animate-pulse">Saving...</span>}
            </div>

            <textarea
                className="flex-1 w-full bg-secondary/30 rounded-lg p-3 outline-none resize-none focus:bg-secondary/50 transition-colors text-sm font-medium leading-relaxed"
                placeholder="Jot down formulas, ideas, or reminders here..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
            />

            <div className="mt-2 text-xs text-muted-foreground text-right">
                {notes.length} characters
            </div>
        </div>
    )
}

export default StudyNotes
