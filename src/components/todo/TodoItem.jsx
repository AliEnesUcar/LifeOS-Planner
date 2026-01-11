import { Trash2, Check, Clock, StickyNote, AlertCircle } from 'lucide-react'

const TodoItem = ({ todo, onToggle, onDelete }) => {
    const priorityColors = {
        low: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
        medium: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
        high: 'bg-red-500/10 text-red-500 border-red-500/20'
    }

    return (
        <div className={`
      group flex items-start gap-4 p-4 rounded-xl border transition-all duration-200
      ${todo.completed
                ? 'bg-secondary/20 border-border/50 opacity-60'
                : 'bg-card border-border hover:border-primary/50 shadow-sm'
            }
    `}>
            <button
                onClick={() => onToggle(todo.id)}
                className={`
          mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors shrink-0
          ${todo.completed
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-muted-foreground hover:border-primary'
                    }
        `}
            >
                {todo.completed && <Check size={14} strokeWidth={3} />}
            </button>

            <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-4">
                    <span className={`
                text-lg font-medium transition-all leading-tight
                ${todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'}
            `}>
                        {todo.text}
                    </span>
                    <button
                        onClick={() => onDelete(todo.id)}
                        className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive p-1 rounded transition-all shrink-0"
                        title="Delete task"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>

                <div className="flex flex-wrap gap-2 items-center">
                    {todo.priority && (
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${priorityColors[todo.priority]}`}>
                            {todo.priority}
                        </span>
                    )}
                    {todo.dueTime && (
                        <span className="text-xs text-muted-foreground flex items-center gap-1 bg-secondary px-2 py-0.5 rounded-md">
                            <Clock size={12} /> {todo.dueTime}
                        </span>
                    )}
                </div>

                {todo.notes && (
                    <div className="text-sm text-muted-foreground bg-secondary/30 p-2 rounded-lg flex gap-2 items-start mt-1">
                        <StickyNote size={14} className="mt-0.5 shrink-0 opacity-70" />
                        <p>{todo.notes}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default TodoItem
