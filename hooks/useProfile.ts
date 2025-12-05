import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { Database } from '../types/supabase'
import { useAuth } from './useAuth'

type Profile = Database['public']['Tables']['profiles']['Row']

export function useProfile() {
    const { user } = useAuth()
    const [profile, setProfile] = useState<Profile | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!user) {
            setLoading(false)
            return
        }

        const fetchProfile = async () => {
            try {
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single()

                if (error) {
                    console.error('Error fetching profile:', error)
                    // Profile might not exist yet if trigger failed or race condition
                } else {
                    setProfile(data)
                }
            } catch (err) {
                console.error('Unexpected error fetching profile', err)
            } finally {
                setLoading(false)
            }
        }

        fetchProfile()
    }, [user])

    return { profile, loading }
}
