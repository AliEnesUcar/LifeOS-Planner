import { useState, useEffect } from 'react'
import MovieCard from '../components/movies/MovieCard'
import { Plus, Search } from 'lucide-react'

const Movies = () => {
    const [movies, setMovies] = useState(() => {
        const saved = localStorage.getItem('lifeos-movies')
        return saved ? JSON.parse(saved) : []
    })
    const [showForm, setShowForm] = useState(false)
    const [activeTab, setActiveTab] = useState('watchlist') // 'watchlist' | 'watched'
    const [newMovie, setNewMovie] = useState({ title: '', genre: '', rating: '5' })

    useEffect(() => {
        localStorage.setItem('lifeos-movies', JSON.stringify(movies))
    }, [movies])

    const addMovie = (e) => {
        e.preventDefault()
        if (newMovie.title) {
            setMovies([...movies, { ...newMovie, id: Date.now(), watched: false }])
            setNewMovie({ title: '', genre: '', rating: '5' })
            setShowForm(false)
        }
    }

    const toggleWatched = (id) => {
        setMovies(movies.map(m => m.id === id ? { ...m, watched: !m.watched } : m))
    }

    const deleteMovie = (id) => {
        setMovies(movies.filter(m => m.id !== id))
    }

    const filteredMovies = movies.filter(m => activeTab === 'watched' ? m.watched : !m.watched)

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                        Movies & Series
                    </h2>
                    <p className="text-muted-foreground">Track what you want to watch.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-all custom-shadow"
                >
                    <Plus size={18} />
                    Add Title
                </button>
            </div>

            {showForm && (
                <form onSubmit={addMovie} className="p-6 rounded-2xl bg-secondary/30 border border-border grid gap-4 md:grid-cols-4 animate-in slide-in-from-top-4">
                    <input
                        placeholder="Title"
                        className="input-field md:col-span-2 bg-card px-4 py-2 rounded-lg border border-border"
                        value={newMovie.title}
                        onChange={e => setNewMovie({ ...newMovie, title: e.target.value })}
                        required
                    />
                    <input
                        placeholder="Genre (e.g. Sci-Fi)"
                        className="input-field bg-card px-4 py-2 rounded-lg border border-border"
                        value={newMovie.genre}
                        onChange={e => setNewMovie({ ...newMovie, genre: e.target.value })}
                    />
                    <select
                        className="input-field bg-card px-4 py-2 rounded-lg border border-border"
                        value={newMovie.rating}
                        onChange={e => setNewMovie({ ...newMovie, rating: e.target.value })}
                    >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(r => <option key={r} value={r}>{r} Stars</option>)}
                    </select>
                    <button type="submit" className="md:col-span-4 bg-primary text-primary-foreground rounded-lg py-2 font-medium hover:bg-primary/90">
                        Add to Library
                    </button>
                </form>
            )}

            <div className="flex gap-4 border-b border-border">
                {['watchlist', 'watched'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`
              pb-3 px-4 text-sm font-medium transition-all relative
              ${activeTab === tab ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}
            `}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)} ({movies.filter(m => tab === 'watched' ? m.watched : !m.watched).length})
                        {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />}
                    </button>
                ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredMovies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} onToggleWatched={toggleWatched} onDelete={deleteMovie} />
                ))}

                {filteredMovies.length === 0 && !showForm && (
                    <div className="col-span-full text-center py-20 text-muted-foreground bg-secondary/20 rounded-2xl border border-dashed border-border">
                        {activeTab === 'watchlist' ? 'Your watchlist is empty.' : 'No watched movies yet.'}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Movies
