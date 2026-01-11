const TodoFilters = ({ currentFilter, onFilterChange, counts }) => {
    const filters = [
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active' },
        { id: 'completed', label: 'Completed' },
    ]

    return (
        <div className="flex gap-2 p-1 bg-secondary/30 rounded-lg w-fit">
            {filters.map((filter) => (
                <button
                    key={filter.id}
                    onClick={() => onFilterChange(filter.id)}
                    className={`
            px-4 py-1.5 rounded-md text-sm font-medium transition-all
            ${currentFilter === filter.id
                            ? 'bg-card text-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                        }
          `}
                >
                    {filter.label} <span className="ml-1 text-xs opacity-60">({counts[filter.id]})</span>
                </button>
            ))}
        </div>
    )
}

export default TodoFilters
