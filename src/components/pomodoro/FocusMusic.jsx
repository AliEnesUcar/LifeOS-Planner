import { useState, useRef, useEffect } from 'react'
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react'

const TRACKS = [
    { id: 'rain', name: 'Rain', url: 'https://cdn.pixabay.com/download/audio/2021/08/09/audio_27520e5416.mp3?filename=rain-and-nostalgia-115048.mp3' },
    { id: 'forest', name: 'Forest', url: 'https://cdn.pixabay.com/download/audio/2021/09/06/audio_3232029724.mp3?filename=forest-wind-and-birds-6881.mp3' },
    { id: 'white', name: 'White Noise', url: 'https://cdn.pixabay.com/download/audio/2022/11/04/audio_33a758d60c.mp3?filename=white-noise-8117.mp3' }
]

const FocusMusic = () => {
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTrack, setCurrentTrack] = useState(TRACKS[0])
    const [volume, setVolume] = useState(0.5)
    const audioRef = useRef(null)

    // Handle Volume
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume
        }
    }, [volume])

    // Handle Play/Pause via state to keep UI in sync, 
    // but the actual play() call is safer with direct interaction or effect hook
    useEffect(() => {
        const audio = audioRef.current
        if (!audio) return

        if (isPlaying) {
            const playPromise = audio.play()
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.error("Playback failed:", error)
                    setIsPlaying(false) // Revert UI if blocked
                })
            }
        } else {
            audio.pause()
        }
    }, [isPlaying, currentTrack]) // Re-run if track changes to ensure new track plays if 'isPlaying' is true

    const togglePlay = () => {
        setIsPlaying(!isPlaying)
    }

    return (
        <div className="bg-secondary/20 backdrop-blur-sm border border-border/50 rounded-2xl p-4 w-full max-w-xs transition-all hover:bg-secondary/30">
            {/* Hidden Audio Element */}
            <audio
                ref={audioRef}
                src={currentTrack.url}
                loop
                onEnded={() => setIsPlaying(false)}
            />

            <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                <Music size={16} />
                <h3 className="text-xs font-bold uppercase tracking-wider">Focus Sounds</h3>
            </div>

            <div className="flex items-center justify-between gap-4">
                <button
                    onClick={togglePlay}
                    className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 transition-transform"
                >
                    {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
                </button>

                <div className="flex-1 flex flex-col gap-1">
                    <select
                        className="bg-transparent text-sm font-medium outline-none cursor-pointer"
                        value={currentTrack.id}
                        onChange={(e) => setCurrentTrack(TRACKS.find(t => t.id === e.target.value))}
                    >
                        {TRACKS.map(t => (
                            <option key={t.id} value={t.id} className="bg-card text-foreground">{t.name}</option>
                        ))}
                    </select>
                </div>

                <div className="group relative flex items-center">
                    <button className="text-muted-foreground hover:text-foreground p-2">
                        {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </button>
                    {/* Volume Slider on Hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block p-2 bg-popover rounded-lg shadow-xl border border-border">
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={volume}
                            onChange={(e) => setVolume(parseFloat(e.target.value))}
                            className="h-24 -rotate-90 origin-center accent-primary cursor-pointer w-4"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FocusMusic
