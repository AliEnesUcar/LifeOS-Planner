import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts'

const AnalyticsCharts = () => {
    // Mock Data - In a real app, this would be calculated from actual usage logs
    const weeklyActivity = [
        { day: 'Mon', tasks: 4 },
        { day: 'Tue', tasks: 7 },
        { day: 'Wed', tasks: 5 },
        { day: 'Thu', tasks: 9 },
        { day: 'Fri', tasks: 6 },
        { day: 'Sat', tasks: 3 },
        { day: 'Sun', tasks: 2 },
    ]

    // Calculate real focus vs break from Pomodoro settings or history if available
    // For now, using static distribution logic
    const focusDistribution = [
        { name: 'Focus', value: 75, color: '#3b82f6' }, // blue-500
        { name: 'Break', value: 25, color: '#a855f7' }, // purple-500
    ]

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Activity Chart */}
            <div className="bg-card border border-border/50 p-6 rounded-2xl shadow-sm">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <span className="w-1 h-6 bg-primary rounded-full"></span>
                    Weekly Activity
                </h3>
                <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyActivity}>
                            <XAxis
                                dataKey="day"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${value}`}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                                itemStyle={{ color: 'hsl(var(--foreground))' }}
                                cursor={{ fill: 'hsl(var(--secondary)/0.3)' }}
                            />
                            <Bar dataKey="tasks" radius={[4, 4, 0, 0]}>
                                {weeklyActivity.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill="hsl(var(--primary))" />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Focus Distribution Chart */}
            <div className="bg-card border border-border/50 p-6 rounded-2xl shadow-sm">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                    Focus Distribution
                </h3>
                <div className="h-[250px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={focusDistribution}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {focusDistribution.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                                itemStyle={{ color: 'hsl(var(--foreground))' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    {/* Center Text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-3xl font-bold">75%</span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">Focus</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AnalyticsCharts
