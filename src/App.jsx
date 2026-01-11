import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/common/PrivateRoute'
import Login from './pages/auth/Login'
import SignUp from './pages/auth/SignUp'

import Sidebar from './components/layout/Sidebar'
// QuickAction import removed
import Dashboard from './pages/Dashboard'
import Todo from './pages/Todo'
import Pomodoro from './pages/Pomodoro'
import Calendar from './pages/Calendar'
import Habits from './pages/Habits'
import Study from './pages/Study'
import SpecialDays from './pages/SpecialDays'
import Lists from './pages/Lists'
import Achievements from './pages/Achievements'
import Profile from './pages/Profile'

function App() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />

                {/* Protected Routes */}
                <Route
                    path="/*"
                    element={
                        <PrivateRoute>
                            <div className="flex h-screen bg-background text-foreground font-sans antialiased overflow-hidden">
                                <Sidebar />
                                <main className="flex-1 overflow-auto p-8 relative">
                                    <Routes>
                                        <Route path="/" element={<Dashboard />} />
                                        <Route path="/todo" element={<Todo />} />
                                        <Route path="/pomodoro" element={<Pomodoro />} />
                                        <Route path="/calendar" element={<Calendar />} />
                                        <Route path="/habits" element={<Habits />} />
                                        <Route path="/study" element={<Study />} />
                                        <Route path="/special-days" element={<SpecialDays />} />
                                        <Route path="/lists" element={<Lists />} />
                                        <Route path="/achievements" element={<Achievements />} />
                                        <Route path="/profile" element={<Profile />} />
                                    </Routes>
                                    {/* QuickAction removed as requested */}
                                </main>
                            </div>
                        </PrivateRoute>
                    }
                />
            </Routes>
        </AuthProvider>
    )
}

export default App


