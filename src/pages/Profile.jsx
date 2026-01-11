import { useState, useEffect } from 'react'
import { Save, Trash2, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabaseClient'

const Profile = () => {
    const { user, signOut } = useAuth()
    const [profile, setProfile] = useState({ name: '', email: '', bio: '', avatar: null })
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [isSaved, setIsSaved] = useState(false)

    useEffect(() => {
        const fetchProfile = async () => {
            if (user) {
                try {
                    const { data, error } = await supabase
                        .from('profiles')
                        .select('*')
                        .eq('id', user.id)
                        .single()

                    if (data) {
                        setProfile({
                            name: data.username || data.full_name || '',
                            email: user.email || '', // Email comes from auth.users mostly
                            bio: data.website || '', // Mapping website to bio for now as schema has 'website'
                            avatar: data.avatar_url || null
                        })
                    } else {
                        // If no profile row exists yet
                        setProfile(prev => ({ ...prev, email: user.email }))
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

    const handleSave = async (e) => {
        e.preventDefault()
        setSaving(true)
        try {
            const updates = {
                id: user.id,
                username: profile.name,
                full_name: profile.name,
                website: profile.bio, // Using website column for bio temporarily or add a bio column later
                updated_at: new Date(),
            }

            const { error } = await supabase.from('profiles').upsert(updates)

            if (error) throw error

            // Also update auth email if changed (requires confirmation usually, skipping for complexity now or just display only)

            setIsSaved(true)
            setTimeout(() => setIsSaved(false), 2000)
        } catch (error) {
            alert('Error updating profile: ' + error.message)
        } finally {
            setSaving(false)
        }
    }

    const clearData = () => {
        if (confirm('Are you sure? This will sign you out.')) {
            signOut()
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Profile & Settings</h2>
                <p className="text-muted-foreground">Manage your personal information and app data.</p>
            </div>

            <form onSubmit={handleSave} className="space-y-6">

                {/* Avatar Placeholder */}
                <div className="flex flex-col items-center gap-4">
                    <div className="relative group cursor-pointer w-28 h-28">
                        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-card shadow-2xl relative bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white">
                            {profile.avatar ? (
                                <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                (profile.name || 'U').charAt(0).toUpperCase()
                            )}
                        </div>
                        {/* Avatar upload removed for brevity/complexity - can add storage later */}
                    </div>
                </div>

                <div className="space-y-4 bg-card border border-border p-6 rounded-2xl">
                    <div className="grid gap-2">
                        <label className="text-sm font-medium">Username / Display Name</label>
                        <input
                            type="text"
                            className="input-field bg-secondary/30 border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none"
                            value={profile.name}
                            onChange={e => setProfile({ ...profile, name: e.target.value })}
                        />
                    </div>

                    <div className="grid gap-2">
                        <label className="text-sm font-medium">Email</label>
                        <input
                            type="email"
                            disabled
                            className="input-field bg-secondary/30 border border-border rounded-xl px-4 py-3 opacity-60 cursor-not-allowed"
                            value={profile.email}
                        />
                    </div>

                    <div className="grid gap-2">
                        <label className="text-sm font-medium">Bio (Website/Link)</label>
                        <textarea
                            className="input-field bg-secondary/30 border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none min-h-[100px] resize-none"
                            value={profile.bio}
                            onChange={e => setProfile({ ...profile, bio: e.target.value })}
                            placeholder="Tell us a bit about yourself..."
                        />
                    </div>

                    <div className="pt-2 flex items-center gap-4">
                        <button
                            type="submit"
                            disabled={saving}
                            className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50"
                        >
                            <Save size={18} />
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                        {isSaved && <span className="text-green-500 text-sm font-medium animate-in fade-in">Saved successfully!</span>}
                    </div>
                </div>
            </form>

            <div className="border-t border-border pt-8">
                <h3 className="text-lg font-semibold text-destructive mb-4">Danger Zone</h3>
                <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <h4 className="font-medium">Sign Out</h4>
                        <p className="text-sm text-muted-foreground">Sign out of your account on this device.</p>
                    </div>
                    <button
                        type="button"
                        onClick={clearData}
                        className="bg-white text-destructive border border-destructive/30 px-4 py-2 rounded-xl font-medium hover:bg-destructive hover:text-white transition-colors flex items-center gap-2"
                    >
                        <Trash2 size={16} />
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Profile
