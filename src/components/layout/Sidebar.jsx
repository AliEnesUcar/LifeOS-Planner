import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from '../common/ThemeToggle'
import {
    LayoutDashboard,
    CheckSquare,
    Timer,
    CalendarDays,
    Activity,
    BookOpen,
    Gift,
    Film,
    Trophy,
    Settings,
    List
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const Sidebar = () => {
    const location = useLocation();
    const { user } = useAuth(); // Get user from context

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: CheckSquare, label: 'Todo', path: '/todo' },
        { icon: Timer, label: 'Pomodoro', path: '/pomodoro' },
        { icon: CalendarDays, label: 'Calendar', path: '/calendar' },
        { icon: Activity, label: 'Habits', path: '/habits' },
        { icon: BookOpen, label: 'Study', path: '/study' },
        { icon: Gift, label: 'Special Days', path: '/special-days' },
        { icon: List, label: 'Lists', path: '/lists' },
        { icon: Trophy, label: 'Achievements', path: '/achievements' },
        { icon: Settings, label: 'Profile', path: '/profile' },
    ];

    const displayName = user?.user_metadata?.full_name || user?.user_metadata?.username || user?.email?.split('@')[0] || 'User';
    const initial = displayName.charAt(0).toUpperCase();

    return (
        <aside className="w-64 h-full bg-secondary/30 border-r border-border p-4 flex flex-col glass">
            <div className="mb-8 px-4 py-2">
                <Link to="/" className="block">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        LifeOS
                    </h1>
                </Link>
            </div>

            <nav className="space-y-2 flex-1 overflow-y-auto custom-scrollbar">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive
                                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                                }`}
                        >
                            <Icon size={20} className={`transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className="mt-auto p-4 border-t border-border/50 flex items-center justify-between gap-2">
                <Link to="/profile" className="flex items-center gap-3 p-2 rounded-lg bg-card/50 hover:bg-card transition-all flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-violet-500 overflow-hidden flex items-center justify-center text-white font-bold border border-border shrink-0">
                        {user?.user_metadata?.avatar_url ? (
                            <img src={user.user_metadata.avatar_url} alt="User" className="w-full h-full object-cover" />
                        ) : (
                            initial
                        )}
                    </div>
                    <div className="truncate">
                        <p className="text-sm font-medium truncate">
                            {displayName}
                        </p>
                        <p className="text-xs text-muted-foreground">Free Plan</p>
                    </div>
                </Link>
                <div className="hidden sm:block">
                    <ThemeToggle />
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
