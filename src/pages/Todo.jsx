import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import TodoInput from '../components/todo/TodoInput'
import TodoItem from '../components/todo/TodoItem'
import TodoFilters from '../components/todo/TodoFilters'
import { ArrowUpDown } from 'lucide-react'

const Todo = () => {
    const { user } = useAuth()
    const [todos, setTodos] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState('all')
    const [sortType, setSortType] = useState('newest')

    const fetchTodos = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('todos')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setTodos(data)
        } catch (error) {
            console.error('Error fetching todos:', error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (user) fetchTodos()
    }, [user])

    const addTodo = async (todoData) => {
        try {
            const newTodo = {
                user_id: user.id,
                text: todoData.text,
                priority: todoData.priority,
                due_time: todoData.dueTime || null, // Handle empty string if input is empty
                notes: todoData.notes,
                completed: false
            }

            const { data, error } = await supabase
                .from('todos')
                .insert([newTodo])
                .select()

            if (error) throw error
            setTodos([data[0], ...todos])
        } catch (error) {
            console.error('Error adding todo:', error.message)
        }
    }

    const toggleTodo = async (id) => {
        try {
            const todoToToggle = todos.find(t => t.id === id)
            const { error } = await supabase
                .from('todos')
                .update({ completed: !todoToToggle.completed })
                .eq('id', id)

            if (error) throw error

            setTodos(todos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            ))
        } catch (error) {
            console.error('Error toggling todo:', error.message)
        }
    }

    const deleteTodo = async (id) => {
        try {
            const { error } = await supabase
                .from('todos')
                .delete()
                .eq('id', id)

            if (error) throw error
            setTodos(todos.filter(todo => todo.id !== id))
        } catch (error) {
            console.error('Error deleting todo:', error.message)
        }
    }

    const clearCompleted = async () => {
        try {
            const { error } = await supabase
                .from('todos')
                .delete()
                .eq('completed', true)

            if (error) throw error
            setTodos(todos.filter(t => !t.completed))
        } catch (error) {
            console.error('Error clearing completed:', error)
        }
    }

    // Filter Logic
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed
        if (filter === 'completed') return todo.completed
        return true
    })

    // Sort Logic
    const sortedTodos = [...filteredTodos].sort((a, b) => {
        switch (sortType) {
            case 'oldest':
                return new Date(a.created_at) - new Date(b.created_at)
            case 'priority': {
                const map = { high: 3, medium: 2, low: 1 }
                return (map[b.priority] || 0) - (map[a.priority] || 0)
            }
            case 'due': {
                if (!a.due_time) return 1
                if (!b.due_time) return -1
                return a.due_time.localeCompare(b.due_time)
            }
            case 'newest':
            default:
                return new Date(b.created_at) - new Date(a.created_at)
        }
    })

    const counts = {
        all: todos.length,
        active: todos.filter(t => !t.completed).length,
        completed: todos.filter(t => t.completed).length
    }

    if (loading) return <div className="p-8 text-center">Loading tasks...</div>

    return (
        <div className="space-y-8 max-w-4xl mx-auto pb-10">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                    Daily To-Do
                </h2>
                <p className="text-muted-foreground">Stay organized and focused on what matters.</p>
            </div>

            <TodoInput onAdd={addTodo} />

            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <TodoFilters
                        currentFilter={filter}
                        onFilterChange={setFilter}
                        counts={counts}
                    />

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-secondary/30 rounded-lg px-3 py-1.5 border border-border">
                            <ArrowUpDown size={14} className="text-muted-foreground" />
                            <select
                                value={sortType}
                                onChange={(e) => setSortType(e.target.value)}
                                className="bg-transparent text-sm font-medium outline-none cursor-pointer"
                            >
                                <option value="newest">Newest First</option>
                                <option value="oldest">Oldest First</option>
                                <option value="priority">Priority (High-Low)</option>
                                <option value="due">Due Time</option>
                            </select>
                        </div>

                        {todos.some(t => t.completed) && (
                            <button
                                onClick={clearCompleted}
                                className="text-sm text-destructive hover:underline"
                            >
                                Clear Completed
                            </button>
                        )}
                    </div>
                </div>

                <div className="space-y-3">
                    {sortedTodos.length > 0 ? (
                        sortedTodos.map(todo => (
                            <TodoItem
                                key={todo.id}
                                todo={todo}
                                onToggle={toggleTodo}
                                onDelete={deleteTodo}
                            />
                        ))
                    ) : (
                        <div className="text-center py-12 text-muted-foreground bg-secondary/20 rounded-xl border border-dashed border-border">
                            {filter === 'completed'
                                ? "No completed tasks yet. Keep going!"
                                : "No tasks found. Add one to get started!"
                            }
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Todo
