import { useState, useEffect } from 'react'
import { Plus, Trash2, List, X } from 'lucide-react'

const Lists = () => {
    const [lists, setLists] = useState(() => {
        const saved = localStorage.getItem('lifeos-lists')
        return saved ? JSON.parse(saved) : [
            { id: '1', title: 'Movies to Watch', items: [] },
            { id: '2', title: 'Books to Read', items: [] },
            { id: '3', title: 'Travel Destinations', items: [] }
        ]
    })

    const [activeListId, setActiveListId] = useState(lists[0]?.id || '')
    const [newItem, setNewItem] = useState('')
    const [showNewListForm, setShowNewListForm] = useState(false)
    const [newListTitle, setNewListTitle] = useState('')

    useEffect(() => {
        localStorage.setItem('lifeos-lists', JSON.stringify(lists))
    }, [lists])

    // If active list gets deleted, switch to another
    useEffect(() => {
        if (!lists.find(l => l.id === activeListId) && lists.length > 0) {
            setActiveListId(lists[0].id)
        }
    }, [lists, activeListId])

    const handleAddList = (e) => {
        e.preventDefault()
        if (newListTitle.trim()) {
            const newList = { id: Date.now().toString(), title: newListTitle, items: [] }
            setLists([...lists, newList])
            setActiveListId(newList.id)
            setNewListTitle('')
            setShowNewListForm(false)
        }
    }

    const deleteList = (id) => {
        if (confirm('Delete this entire list?')) {
            setLists(lists.filter(l => l.id !== id))
        }
    }

    const handleAddItem = (e) => {
        e.preventDefault()
        if (newItem.trim()) {
            setLists(lists.map(list => {
                if (list.id === activeListId) {
                    return {
                        ...list,
                        items: [...list.items, { id: Date.now(), text: newItem, completed: false }]
                    }
                }
                return list
            }))
            setNewItem('')
        }
    }

    const toggleItem = (listId, itemId) => {
        setLists(lists.map(list => {
            if (list.id === listId) {
                return {
                    ...list,
                    items: list.items.map(item =>
                        item.id === itemId ? { ...item, completed: !item.completed } : item
                    )
                }
            }
            return list
        }))
    }

    const deleteItem = (listId, itemId) => {
        setLists(lists.map(list => {
            if (list.id === listId) {
                return {
                    ...list,
                    items: list.items.filter(item => item.id !== itemId)
                }
            }
            return list
        }))
    }

    const activeList = lists.find(l => l.id === activeListId)

    return (
        <div className="flex h-[calc(100vh-6rem)] gap-6 overflow-hidden">
            {/* Sidebar List Menu */}
            <div className="w-64 flex flex-col gap-4 border-r border-border pr-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">My Lists</h2>
                    <button
                        onClick={() => setShowNewListForm(true)}
                        className="p-2 hover:bg-secondary rounded-lg transition-colors"
                    >
                        <Plus size={20} />
                    </button>
                </div>

                {showNewListForm && (
                    <form onSubmit={handleAddList} className="flex gap-2">
                        <input
                            autoFocus
                            placeholder="List Name..."
                            className="flex-1 bg-secondary/50 rounded-lg px-3 py-1.5 text-sm outline-none border border-transparent focus:border-primary"
                            value={newListTitle}
                            onChange={e => setNewListTitle(e.target.value)}
                        />
                        <button type="submit" hidden />
                        <button
                            type="button"
                            onClick={() => setShowNewListForm(false)}
                            className="text-muted-foreground hover:text-foreground"
                        >
                            <X size={16} />
                        </button>
                    </form>
                )}

                <div className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
                    {lists.map(list => (
                        <div key={list.id} className="group relative">
                            <button
                                onClick={() => setActiveListId(list.id)}
                                className={`
                  w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3
                  ${activeListId === list.id
                                        ? 'bg-primary text-primary-foreground shadow-md'
                                        : 'hover:bg-secondary text-muted-foreground hover:text-foreground'
                                    }
                `}
                            >
                                <List size={18} />
                                <span className="font-medium truncate">{list.title}</span>
                                <span className="ml-auto text-xs opacity-60 bg-black/10 px-2 py-0.5 rounded-full">
                                    {list.items.filter(i => !i.completed).length}
                                </span>
                            </button>

                            <button
                                onClick={(e) => { e.stopPropagation(); deleteList(list.id) }}
                                className={`
                  absolute right-2 top-3 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity
                  ${activeListId === list.id ? 'text-primary-foreground/70 hover:bg-black/10' : 'text-muted-foreground hover:text-destructive hover:bg-destructive/10'}
                `}
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main List Content */}
            <div className="flex-1 flex flex-col min-w-0 bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                {activeList ? (
                    <>
                        <div className="p-6 border-b border-border bg-secondary/10 flex justify-between items-center">
                            <div>
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                                    {activeList.title}
                                </h1>
                                <p className="text-muted-foreground text-sm mt-1">
                                    {activeList.items.length} items • {activeList.items.filter(i => i.completed).length} completed
                                </p>
                            </div>
                        </div>

                        <div className="p-6 border-b border-border">
                            <form onSubmit={handleAddItem} className="flex gap-4">
                                <input
                                    placeholder={`Add to ${activeList.title}...`}
                                    className="flex-1 bg-secondary/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20"
                                    value={newItem}
                                    onChange={e => setNewItem(e.target.value)}
                                />
                                <button
                                    type="submit"
                                    disabled={!newItem.trim()}
                                    className="bg-primary text-primary-foreground px-6 font-medium rounded-xl hover:bg-primary/90 disabled:opacity-50 transition-all"
                                >
                                    Add
                                </button>
                            </form>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-2 custom-scrollbar">
                            {activeList.items.length > 0 ? (
                                // Sort: Uncompleted first
                                [...activeList.items].sort((a, b) => a.completed - b.completed).map(item => (
                                    <div
                                        key={item.id}
                                        className={`
                      group flex items-center gap-4 p-4 rounded-xl border transition-all
                      ${item.completed ? 'bg-secondary/20 border-transparent opacity-60' : 'bg-card border-border hover:border-primary/30'}
                    `}
                                    >
                                        <button
                                            onClick={() => toggleItem(activeList.id, item.id)}
                                            className={`
                        w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors
                        ${item.completed ? 'bg-primary border-primary text-primary-foreground' : 'border-muted-foreground hover:border-primary'}
                      `}
                                        >
                                            {item.completed && <Plus size={14} className="rotate-45" strokeWidth={3} />}
                                        </button>

                                        <span className={`flex-1 font-medium ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                                            {item.text}
                                        </span>

                                        <button
                                            onClick={() => deleteItem(activeList.id, item.id)}
                                            className="opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground opacity-50">
                                    <List size={48} className="mb-4" />
                                    <p>List is empty</p>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        Select or create a list to get started.
                    </div>
                )}
            </div>
        </div>
    )
}

export default Lists
