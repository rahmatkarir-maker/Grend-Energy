import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { Profile, UserRole } from '@/types/database'

interface AuthContextType {
  user: User | null
  session: Session | null
  profile: Profile | null
  role: UserRole | null
  isLoading: boolean
  isAdmin: boolean
  isCustomer: boolean
  isStaff: boolean
  loginAsDemo: (role: 'admin' | 'customer') => void
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(() => {
    const saved = localStorage.getItem('demo_profile')
    return saved ? JSON.parse(saved) : null
  })
  const [isLoading, setIsLoading] = useState(true)

  const loginAsDemo = (demoRole: 'admin' | 'customer') => {
    const mockProfile: Profile = {
      id: demoRole === 'admin' ? 'demo-admin-id' : 'demo-customer-id',
      role: demoRole === 'admin' ? 'super_admin' : 'customer',
      full_name: demoRole === 'admin' ? 'Super Administrator' : 'Pelanggan Green Energy',
      email: demoRole === 'admin' ? 'admin@greenenergy.id' : 'pelanggan@gmail.com',
      phone: '085352479910',
      avatar_url: null,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    const mockUser: any = {
      id: mockProfile.id,
      email: mockProfile.email,
      user_metadata: { full_name: mockProfile.full_name },
    }
    setProfile(mockProfile)
    setUser(mockUser)
    localStorage.setItem('demo_profile', JSON.stringify(mockProfile))
    localStorage.setItem('demo_user', JSON.stringify(mockUser))
  }

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (!error && data) {
        setProfile(data as Profile)
      } else {
        setProfile({
          id: userId,
          role: 'customer',
          full_name: user?.user_metadata?.full_name || 'Pelanggan Green Energy',
          email: user?.email || '',
          phone: null,
          avatar_url: null,
          is_active: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
      }
    } catch {
      // safe fallback
    }
  }

  useEffect(() => {
    const savedDemoUser = localStorage.getItem('demo_user')
    if (savedDemoUser) {
      setUser(JSON.parse(savedDemoUser))
      setIsLoading(false)
      return
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchProfile(session.user.id)
      }
      setIsLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchProfile(session.user.id)
      } else if (!localStorage.getItem('demo_user')) {
        setProfile(null)
      }
      setIsLoading(false)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const signOut = async () => {
    localStorage.removeItem('demo_profile')
    localStorage.removeItem('demo_user')
    await supabase.auth.signOut()
    setUser(null)
    setSession(null)
    setProfile(null)
  }

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id)
    }
  }

  const role = profile?.role ?? (user ? 'customer' : null)
  const isAdmin = role === 'super_admin' || role === 'admin'
  const isCustomer = role === 'customer'
  const isStaff = ['super_admin', 'admin', 'sales', 'finance', 'project_manager', 'technician'].includes(role || '')

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        role,
        isLoading,
        isAdmin,
        isCustomer,
        isStaff,
        loginAsDemo,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
