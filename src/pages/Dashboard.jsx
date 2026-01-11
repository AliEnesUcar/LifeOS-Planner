import { useState, useEffect } from 'react'
import { Clock, CheckCircle2, Flame, Zap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabaseClient'
import AnalyticsCharts from '../components/dashboard/AnalyticsCharts'
import EnergyWidget from '../components/dashboard/EnergyWidget'

const StatCard = ({ title, value, icon, trend, color, bg }) => (
    <div className="bg-card border border-border/50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl ${bg} ${color}`}>
                {icon}
            </div>
            {trend && <span className="text-xs font-medium bg-secondary px-2 py-1 rounded-full text-muted-foreground">{trend}</span>}
        </div>
        <h3 className="text-muted-foreground text-sm font-medium mb-1">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
    </div>
)

const Dashboard = () => {
    const { user } = useAuth()
    const [userName, setUserName] = useState('User')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProfile = async () => {
            if (user) {
                try {
                    const { data, error } = await supabase
                        .from('profiles')
                        .select('username, full_name')
                        .eq('id', user.id)
                        .single()

                    if (data) {
                        setUserName(data.username || data.full_name || user.email?.split('@')[0] || 'User')
                    }
                } catch (error) {
                    console.error('Error fetching profile:', error)
                } finally {
                    setLoading(false)
                }
            }
        }

        fetchProfile()
    }, [user])

    const greeting = new Date().getHours() < 12 ? 'Good Morning' : new Date().getHours() < 18 ? 'Good Afternoon' : 'Good Evening'

    return (
        <div className="space-y-10 animate-in fade-in duration-500 pb-10">
            {/* Greeting Section */}
            <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {greeting}, {userName}
                </h1>
                <p className="text-muted-foreground mt-2 text-lg">
                    Daily Motto: <span className="text-foreground font-medium">"Make yesterday jealous."</span>
                </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Focus Time"
                    value="4h 30m"
                    icon={<Clock size={20} />}
                    trend="+12% vs last week"
                    color="text-blue-500"
                    bg="bg-blue-500/10"
                />
                <StatCard
                    title="Tasks Done"
                    value="12"
                    icon={<CheckCircle2 size={20} />}
                    trend="85% completion rate"
                    color="text-green-500"
                    bg="bg-green-500/10"
                />
                <StatCard
                    title="Streak"
                    value="5 Days"
                    icon={<Flame size={20} />}
                    trend="Keep it burning!"
                    color="text-orange-500"
                    bg="bg-orange-500/10"
                />
                <StatCard
                    title="Energy"
                    value="High"
                    icon={<Zap size={20} />}
                    trend="Peak productivity"
                    color="text-yellow-500"
                    bg="bg-yellow-500/10"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Analytics */}
                <div className="lg:col-span-2 space-y-8">
                    <AnalyticsCharts />
                </div>

                {/* Right Column: Widgets */}
                <div className="space-y-8">
                    <EnergyWidget />

                    {/* Mini Quote Widget */}
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
                        <blockquote className="text-lg font-medium italic mb-4">
                            "Focus on being productive instead of busy."
                        </blockquote>
                        <div className="text-xs font-bold uppercase tracking-widest opacity-80">
                            — Tim Ferriss
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
