import { useState, useRef, useEffect } from 'react'
import { Plus, CheckSquare, Gift, FileText, X } from 'lucide-react'

const QuickAction = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [activeModal, setActiveModal] = useState(null) // 'todo', 'special', 'note'

    // Form States
    const [todoText, setTodoText] = useState('')
    const [specialTitle, setSpecialTitle] = useState('')
    const [specialDate, setSpecialDate] = useState('')
    const [noteText, setNoteText] = useState('')

    // Close menu when clicking outside
    const containerRef = useRef(null)
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target) && !activeModal) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [activeModal])

    const handleAddTodo = (e) => {
        e.preventDefault()
        if (!todoText.trim()) return

        const todos = JSON.parse(localStorage.getItem('lifeos-todos') || '[]')
        const newTodo = {
            id: Date.now(),
            text: todoText,
            completed: false,
            createdAt: new Date().toISOString(),
            priority: 'medium' // Default
        }
        localStorage.setItem('lifeos-todos', JSON.stringify([newTodo, ...todos]))

        // Dispatch storage event to update other components
        window.dispatchEvent(new Event('storage'))

        setTodoText('')
        setActiveModal(null)
        setIsOpen(false)
    }

    const handleAddSpecialDay = (e) => {
        e.preventDefault()
        if (!specialTitle || !specialDate) return

        const days = JSON.parse(localStorage.getItem('lifeos-special-days') || '[]')
        const newDay = {
            id: Date.now(),
            title: specialTitle,
            date: specialDate,
            type: 'Other',
            notes: ''
        }
        localStorage.setItem('lifeos-special-days', JSON.stringify([...days, newDay]))

        window.dispatchEvent(new Event('storage'))

        setSpecialTitle('')
        setSpecialDate('')
        setActiveModal(null)
        setIsOpen(false)
    }

    const handleSaveNote = (e) => {
        e.preventDefault()
        if (!noteText.trim()) return

        // For now, we'll append to a simple "Quick Notes" list in local storage
        // Ideally this would go to a dedicated Notes app or the Study section 
        const notes = JSON.parse(localStorage.getItem('lifeos-quick-notes') || '[]')
        const newNote = {
            id: Date.now(),
            text: noteText,
            createdAt: new Date().toISOString()
        }
        localStorage.setItem('lifeos-quick-notes', JSON.stringify([newNote, ...notes]))

        setNoteText('')
        setActiveModal(null)
        setIsOpen(false)
        alert('Note saved to Quick Notes (stored locally)')
    }

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4" ref={containerRef}>

            {/* Quick Menu Options */}
            {isOpen && !activeModal && (
                <div className="flex flex-col gap-3 animate-in slide-in-from-bottom-5 fade-in duration-200 mb-2">
                    <button
                        onClick={() => setActiveModal('todo')}
                        className="flex items-center gap-3 bg-card border border-border px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-transform"
                    >
                        <span className="font-medium">Add Task</span>
                        <div className="bg-blue-500/10 text-blue-500 p-2 rounded-lg"><CheckSquare size={18} /></div>
                    </button>
                    <button
                        onClick={() => setActiveModal('special')}
                        className="flex items-center gap-3 bg-card border border-border px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-transform"
                    >
                        <span className="font-medium">Special Day</span>
                        <div className="bg-pink-500/10 text-pink-500 p-2 rounded-lg"><Gift size={18} /></div>
                    </button>
                    {/* <button 
                         onClick={() => setActiveModal('note')}
                        className="flex items-center gap-3 bg-card border border-border px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-transform"
                    >
                        <span className="font-medium">Quick Note</span>
                        <div className="bg-yellow-500/10 text-yellow-500 p-2 rounded-lg"><FileText size={18} /></div>
                    </button> */}
                </div>
            )}

            {/* Modals */}
            {activeModal && (
                <div className="absolute bottom-20 right-0 w-80 bg-card border border-border shadow-2xl rounded-2xl p-4 animate-in zoom-in-95 origin-bottom-right">
                    <div className="flex justify-between items-center mb-4 border-b border-border/50 pb-2">
                        <h3 className="font-bold">
                            {activeModal === 'todo' && 'New Task'}
                            {activeModal === 'special' && 'New Special Day'}
                            {activeModal === 'note' && 'Quick Note'}
                        </h3>
                        <button onClick={() => setActiveModal(null)} className="text-muted-foreground hover:text-foreground"><X size={16} /></button>
                    </div>

                    {activeModal === 'todo' && (
                        <form onSubmit={handleAddTodo} className="space-y-3">
                            <input
                                autoFocus
                                placeholder="What needs doing?"
                                className="input-field w-full bg-secondary/30 px-3 py-2 rounded-lg"
                                value={todoText}
                                onChange={e => setTodoText(e.target.value)}
                            />
                            <button type="submit" className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium">Add Task</button>
                        </form>
                    )}

                    {activeModal === 'special' && (
                        <form onSubmit={handleAddSpecialDay} className="space-y-3">
                            <input
                                autoFocus
                                placeholder="Title (e.g. Mom's Birthday)"
                                className="input-field w-full bg-secondary/30 px-3 py-2 rounded-lg"
                                value={specialTitle}
                                onChange={e => setSpecialTitle(e.target.value)}
                            />
                            <input
                                type="date"
                                className="input-field w-full bg-secondary/30 px-3 py-2 rounded-lg text-foreground"
                                value={specialDate}
                                onChange={e => setSpecialDate(e.target.value)}
                            />
                            <button type="submit" className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium">Save Date</button>
                        </form>
                    )}
                </div>
            )}

            {/* Main FAB */}
            <button
                onClick={() => {
                    if (activeModal) setActiveModal(null)
                    else setIsOpen(!isOpen)
                }}
                className={`
                    h-14 w-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 z-50
                    ${isOpen || activeModal ? 'bg-destructive text-destructive-foreground rotate-45' : 'bg-primary text-primary-foreground hover:scale-110'}
                `}
            >
                <Plus size={28} strokeWidth={2.5} />
            </button>

            {/* Backdrop for modal */}
            {activeModal && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-[1px] -z-10" onClick={() => setActiveModal(null)}></div>
            )}
        </div>
    )
}

export default QuickAction
