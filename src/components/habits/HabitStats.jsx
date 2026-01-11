import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const HabitStats = ({ habits }) => {
    const data = habits.map(h => ({
        name: h.name,
        progress: Math.min((h.current / h.target) * 100, 100)
    }))

    if (habits.length === 0) return null

    return (
        <div className="h-[300px] w-full mt-8 p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold mb-6">Today's Overview</h3>
            <ResponsiveContainer width="100%" height="80%">
                <BarChart data={data}>
                    <XAxis
                        dataKey="name"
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
                        tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{ borderRadius: '8px', border: 'none', background: '#1e293b' }}
                    />
                    <Bar dataKey="progress" radius={[4, 4, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.progress >= 100 ? '#22c55e' : '#3b82f6'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default HabitStats
