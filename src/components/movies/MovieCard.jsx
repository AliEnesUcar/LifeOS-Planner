import { Star, Check, Trash2, Film } from 'lucide-react'

const MovieCard = ({ movie, onToggleWatched, onDelete }) => {
    return (
        <div className={`
      relative p-4 rounded-xl border flex gap-4 group transition-all
      ${movie.watched
                ? 'bg-secondary/20 border-border opacity-70'
                : 'bg-card border-border hover:border-primary/50 hover:shadow-lg'
            }
    `}>
            <div className={`
        w-24 h-32 rounded-lg flex items-center justify-center shrink-0
        ${movie.watched ? 'bg-secondary' : 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20'}
      `}>
                <Film size={32} className={movie.watched ? 'text-muted-foreground' : 'text-primary'} />
            </div>

            <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                    <h3 className={`font-semibold text-lg ${movie.watched ? 'line-through text-muted-foreground' : ''}`}>
                        {movie.title}
                    </h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground inline-block mt-1">
                        {movie.genre}
                    </span>
                </div>

                <div className="flex items-center gap-1 text-amber-500">
                    <Star size={16} fill="currentColor" />
                    <span className="font-medium">{movie.rating}</span>
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <button
                    onClick={() => onToggleWatched(movie.id)}
                    className={`
            w-8 h-8 rounded-full flex items-center justify-center transition-colors
            ${movie.watched
                            ? 'bg-green-500 text-white'
                            : 'bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground'
                        }
          `}
                    title={movie.watched ? "Mark as unwatched" : "Mark as watched"}
                >
                    <Check size={16} />
                </button>
                <button
                    onClick={() => onDelete(movie.id)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors opacity-0 group-hover:opacity-100"
                    title="Remove"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </div>
    )
}

export default MovieCard
