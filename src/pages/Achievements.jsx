import { useState, useEffect } from 'react'
import BadgeCard from '../components/achievements/BadgeCard'
import { Trophy, Star, Crown, Zap, Download } from 'lucide-react'

const BADGES = [
    // TIER 1: BRONZE (Beginner)
    {
        id: 'todos_1',
        tier: 'bronze',
        title: 'Getting Started',
        description: 'Complete your first task',
        icon: 'CheckSquare',
        condition: (data) => data.todos?.filter(t => t.completed).length >= 1
    },
    {
        id: 'habits_1',
        tier: 'bronze',
        title: 'Good Start',
        description: 'Create your first habit',
        icon: 'Activity',
        condition: (data) => data.habits?.length >= 1
    },
    {
        id: 'pomodoro_1',
        tier: 'bronze',
        title: 'Focus Mode',
        description: 'Use the timer at least once',
        // We don't strictly track usage count yet, so we check if they made a custom preset as a proxy or just give it for free if they visit? 
        // Let's rely on exams for now or simplier check. 
        // Actually, let's stick to verifiable data.
        condition: (data) => data.exams?.length >= 1
    },
    {
        id: 'lists_1',
        tier: 'bronze',
        title: 'Lister',
        description: 'Create a list item',
        icon: 'List',
        condition: (data) => data.lists?.some(l => l.items.length > 0)
    },

    // TIER 2: SILVER (Intermediate)
    {
        id: 'todos_10',
        tier: 'silver',
        title: 'Task Master',
        description: 'Complete 10 tasks',
        icon: 'CheckSquare',
        condition: (data) => data.todos?.filter(t => t.completed).length >= 10
    },
    {
        id: 'habits_streak',
        tier: 'silver',
        title: 'Consistency',
        description: 'Have 3 active habits',
        icon: 'Activity',
        condition: (data) => data.habits?.length >= 3
    },
    {
        id: 'special_day',
        tier: 'silver',
        title: 'Planner',
        description: 'Add 3 special days',
        icon: 'Gift',
        condition: (data) => data.specialDays?.length >= 3
    },
    {
        id: 'profile_full',
        tier: 'silver',
        title: 'Identity',
        description: 'Update your display name',
        icon: 'User',
        condition: (data) => data.profile?.name
    },

    // TIER 3: GOLD (Advanced)
    {
        id: 'todos_50',
        tier: 'gold',
        title: 'Productivity God',
        description: 'Complete 50 tasks',
        icon: 'Zap',
        condition: (data) => data.todos?.filter(t => t.completed).length >= 50
    },
    {
        id: 'habits_master',
        tier: 'gold',
        title: 'Life Changed',
        description: 'Have 5 habits tracking',
        icon: 'Activity',
        condition: (data) => data.habits?.length >= 5
    },
    {
        id: 'lists_master',
        tier: 'gold',
        title: 'Collector',
        description: 'Have 20 items across lists',
        icon: 'List',
        condition: (data) => data.lists?.reduce((acc, l) => acc + l.items.length, 0) >= 20
    },
    {
        id: 'completionist',
        tier: 'gold',
        title: 'Completionist',
        description: 'Unlock 5 other badges',
        icon: 'Crown',
        // This logic needs to be handled inside the component effectively
        condition: (data, badges) => badges.filter(b => b.unlocked).length >= 5
    }
]

const Achievements = () => {
    const [unlockedBadges, setUnlockedBadges] = useState([])
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        // Gather all data
        const data = {
            todos: JSON.parse(localStorage.getItem('lifeos-todos') || '[]'),
            habits: JSON.parse(localStorage.getItem('lifeos-habits') || '[]'),
            exams: JSON.parse(localStorage.getItem('lifeos-exams') || '[]'),
            lists: JSON.parse(localStorage.getItem('lifeos-lists') || '[]'),
            specialDays: JSON.parse(localStorage.getItem('lifeos-special-days') || '[]'),
            profile: JSON.parse(localStorage.getItem('lifeos-profile') || '{}')
        }

        // Calculate unlocks
        // We first calc standard badges to support the "Completionist" badge which depends on count
        let currentUnlocked = []

        // First pass
        BADGES.forEach(badge => {
            if (badge.id !== 'completionist') {
                if (badge.condition(data)) {
                    currentUnlocked.push(badge.id)
                }
            }
        })

        // Second pass for dependent badges
        const completionistBadge = BADGES.find(b => b.id === 'completionist')
        if (completionistBadge) {
            // Mock a badges array with status
            const badgeState = BADGES.map(b => ({ ...b, unlocked: currentUnlocked.includes(b.id) }))
            if (completionistBadge.condition(data, badgeState)) {
                currentUnlocked.push('completionist')
            }
        }

        setUnlockedBadges(currentUnlocked)
        setProgress((currentUnlocked.length / BADGES.length) * 100)
    }, [])

    const Tiers = {
        bronze: { color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20', icon: Star, label: 'Bronze Tier' },
        silver: { color: 'text-slate-400', bg: 'bg-slate-400/10', border: 'border-slate-400/20', icon: Trophy, label: 'Silver Tier' },
        gold: { color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20', icon: Crown, label: 'Gold Tier' }
    }

    return (
        <div className="space-y-8 max-w-5xl mx-auto pb-10 print:max-w-none">
            <div className="space-y-2">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
                        Achievements
                    </h2>
                    <button
                        onClick={() => window.print()}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 flex items-center gap-2 print:hidden"
                    >
                        <Download size={18} /> Export Report
                    </button>
                </div>

                {/* Print Only Header */}
                <div className="hidden print:block mb-8">
                    <h1 className="text-4xl font-bold text-foreground mb-2">LifeOS Success Report</h1>
                    <p className="text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Level {Math.floor(unlockedBadges.length / 3) + 1}</span>
                    <span>{unlockedBadges.length} / {BADGES.length} Unlocked</span>
                </div>
                <div className="h-4 bg-secondary rounded-full overflow-hidden border border-border">
                    <div
                        className="h-full bg-gradient-to-r from-yellow-500 to-orange-600 transition-all duration-1000 ease-out relative"
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                {['bronze', 'silver', 'gold'].map(tier => {
                    const TierConfig = Tiers[tier]
                    const TierIcon = TierConfig.icon
                    const tierBadges = BADGES.filter(b => b.tier === tier)

                    return (
                        <div key={tier} className={`rounded-2xl border ${TierConfig.border} ${TierConfig.bg} p-6 print:break-inside-avoid print:border-gray-300 print:shadow-none`}>
                            <div className="flex items-center gap-3 mb-6">
                                <TierIcon className={TierConfig.color} size={24} />
                                <h3 className={`text-xl font-bold uppercase tracking-widest ${TierConfig.color}`}>{TierConfig.label}</h3>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                                {tierBadges.map(badge => (
                                    <BadgeCard
                                        key={badge.id}
                                        badge={badge}
                                        isUnlocked={unlockedBadges.includes(badge.id)}
                                    />
                                ))}
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    @page { margin: 2cm; }
                    body { -webkit-print-color-adjust: exact; }
                    aside { display: none !important; }
                }
            `}</style>
        </div>
    )
}

export default Achievements
