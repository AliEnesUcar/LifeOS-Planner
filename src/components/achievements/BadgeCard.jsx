import { Trophy, CheckSquare, Activity, BookOpen, Gift, Film, Settings, List, Lock, Crown, Star, Zap, User } from 'lucide-react'

const icons = {
    Trophy, CheckSquare, Activity, BookOpen, Gift, Film, Settings, List, Crown, Star, Zap, User
}

const BadgeCard = ({ badge, isUnlocked }) => {
    const Icon = icons[badge.icon] || Trophy

    // Dynamic glow based on tier if unlocked
    const glowRaw = {
        bronze: 'shadow-orange-500/20 border-orange-500/40',
        silver: 'shadow-slate-400/20 border-slate-400/40',
        gold: 'shadow-yellow-500/20 border-yellow-500/40'
    }

    const glowClass = isUnlocked ? glowRaw[badge.tier] : 'border-border'

    return (
        <div className={`
      relative p-4 rounded-xl border transition-all duration-500 group overflow-hidden
      ${isUnlocked
                ? `bg-background ${glowClass} shadow-lg scale-100`
                : 'bg-secondary/20 opacity-70 grayscale hover:grayscale-0 hover:opacity-100'
            }
    `}>
            {isUnlocked && (
                <div className={`absolute top-0 right-0 p-1.5 rounded-bl-lg text-xs font-bold uppercase text-white
             ${badge.tier === 'gold' ? 'bg-yellow-500' : badge.tier === 'silver' ? 'bg-slate-400' : 'bg-orange-400'}
          `}>
                    Unlocked
                </div>
            )}

            <div className="flex items-start justify-between mb-3">
                <div className={`
          p-3 rounded-xl transition-colors
          ${isUnlocked
                        ? 'bg-secondary text-foreground'
                        : 'bg-secondary/50 text-muted-foreground'
                    }
        `}>
                    <Icon size={24} className={isUnlocked ? (
                        badge.tier === 'gold' ? 'text-yellow-500' :
                            badge.tier === 'silver' ? 'text-slate-400' : 'text-orange-400'
                    ) : ''} />
                </div>
                {!isUnlocked && <Lock size={16} className="text-muted-foreground opacity-50" />}
            </div>

            <h3 className="font-bold mb-1">{badge.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
                {badge.description}
            </p>
        </div>
    )
}

export default BadgeCard
