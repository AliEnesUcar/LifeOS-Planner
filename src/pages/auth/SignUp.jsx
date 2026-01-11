import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../lib/supabaseClient'

const SignUp = () => {
    const { signUp } = useAuth()
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [passwordConfirm, setPasswordConfirm] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (password !== passwordConfirm) {
            return setError('Passwords do not match')
        }

        try {
            setError('')
            setLoading(true)

            // 1. Sign up the user
            const { data, error: signUpError } = await signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: username, // Initially sync full_name with username for simplicity
                        username: username,
                    }
                }
            })

            if (signUpError) throw signUpError

            // 2. Explicitly update the profile table to ensure username is saved
            // (The trigger might handle this, but explicit update is safer given the issues)
            if (data?.user) {
                const { error: profileError } = await supabase
                    .from('profiles')
                    .update({ username: username, full_name: username })
                    .eq('id', data.user.id)

                if (profileError) {
                    console.error('Profile update error:', profileError)
                    // Continue anyway as the user is created
                }

                // If session exists (Email confirm disabled in Supabase), redirect immediately
                if (data.session) {
                    alert('Account created! Welcome.')
                    navigate('/') // Redirect to dashboard
                } else {
                    // Fallback if they haven't disabled it yet
                    alert('Account created! Please check your email or try logging in.')
                    navigate('/login')
                }
            }
        } catch (err) {
            setError('Failed to create account: ' + err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen w-full bg-background relative overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-0 -left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-0 -right-10 w-72 h-72 bg-violet-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

            <div className="w-full max-w-md p-8 glass rounded-2xl shadow-xl z-10 border border-white/10 mx-4">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">LifeOS</h1>
                    <p className="text-muted-foreground mt-2">Create your account</p>
                </div>

                {error && <div className="bg-destructive/10 text-destructive p-3 rounded-lg mb-4 text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium mb-1 block">Username</label>
                        <input
                            type="text"
                            required
                            className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium mb-1 block">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium mb-1 block">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium mb-1 block">Confirm Password</label>
                        <input
                            type="password"
                            required
                            className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="••••••••"
                            value={passwordConfirm}
                            onChange={(e) => setPasswordConfirm(e.target.value)}
                        />
                    </div>
                    <button
                        disabled={loading}
                        className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-bold hover:bg-primary/90 transition-all disabled:opacity-50"
                    >
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm">
                    Already have an account? <Link to="/login" className="text-primary hover:underline font-medium">Log In</Link>
                </div>
            </div>
        </div>
    )
}

export default SignUp
