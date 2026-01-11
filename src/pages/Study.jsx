import { useState, useEffect } from 'react'
import ExamCard from '../components/study/ExamCard'
import StudyNotes from '../components/study/StudyNotes'
import { Plus } from 'lucide-react'

const Study = () => {
    const [exams, setExams] = useState(() => {
        const saved = localStorage.getItem('lifeos-exams')
        return saved ? JSON.parse(saved) : []
    })
    const [showForm, setShowForm] = useState(false)
    const [newExam, setNewExam] = useState({ title: '', course: '', date: '' })

    useEffect(() => {
        localStorage.setItem('lifeos-exams', JSON.stringify(exams))
    }, [exams])

    const addExam = (e) => {
        e.preventDefault()
        if (newExam.title && newExam.date) {
            setExams([...exams, { ...newExam, id: Date.now() }])
            setNewExam({ title: '', course: '', date: '' })
            setShowForm(false)
        }
    }

    const deleteExam = (id) => {
        setExams(exams.filter(e => e.id !== id))
    }

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
                        Study Schedule
                    </h2>
                    <p className="text-muted-foreground">Track exams and study sessions.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-all custom-shadow"
                >
                    <Plus size={18} />
                    Add Exam
                </button>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
                {/* Main Exam List */}
                <div className="lg:col-span-3 space-y-6">
                    {showForm && (
                        <form onSubmit={addExam} className="p-6 rounded-2xl bg-secondary/30 border border-border grid gap-4 md:grid-cols-4 animate-in slide-in-from-top-4">
                            <input
                                placeholder="Exam Title (e.g. Midterm)"
                                className="input-field md:col-span-1 bg-card px-4 py-2 rounded-lg border border-border"
                                value={newExam.title}
                                onChange={e => setNewExam({ ...newExam, title: e.target.value })}
                                required
                            />
                            <input
                                placeholder="Course (e.g. Physics)"
                                className="input-field md:col-span-1 bg-card px-4 py-2 rounded-lg border border-border"
                                value={newExam.course}
                                onChange={e => setNewExam({ ...newExam, course: e.target.value })}
                                required
                            />
                            <input
                                type="datetime-local"
                                className="input-field md:col-span-1 bg-card px-4 py-2 rounded-lg border border-border text-foreground"
                                value={newExam.date}
                                onChange={e => setNewExam({ ...newExam, date: e.target.value })}
                                required
                            />
                            <button type="submit" className="bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90">
                                Save
                            </button>
                        </form>
                    )}

                    <div className="grid gap-6 md:grid-cols-2">
                        {exams.sort((a, b) => new Date(a.date) - new Date(b.date)).map(exam => (
                            <ExamCard key={exam.id} exam={exam} onDelete={deleteExam} />
                        ))}

                        {exams.length === 0 && !showForm && (
                            <div className="col-span-full text-center py-20 text-muted-foreground bg-secondary/20 rounded-2xl border border-dashed border-border">
                                No upcoming exams. Time to relax!
                            </div>
                        )}
                    </div>
                </div>

                {/* Side Panel for Notes */}
                <div className="lg:col-span-1 lg:h-[calc(100vh-12rem)] sticky top-8">
                    <StudyNotes />
                </div>
            </div>
        </div>
    )
}

export default Study
