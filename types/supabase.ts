export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    display_name: string | null
                    avatar_url: string | null
                    bio: string | null
                    role: 'student' | 'developer' | 'founder' | 'ceo' | 'admin'
                    locale: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id: string
                    display_name?: string | null
                    avatar_url?: string | null
                    bio?: string | null
                    role?: 'student' | 'developer' | 'founder' | 'ceo' | 'admin'
                    locale?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    display_name?: string | null
                    avatar_url?: string | null
                    bio?: string | null
                    role?: 'student' | 'developer' | 'founder' | 'ceo' | 'admin'
                    locale?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            courses: {
                Row: {
                    id: string
                    slug: string
                    title: string
                    description: string | null
                    difficulty: string | null
                    cover_url: string | null
                    published: boolean
                    metadata: Json
                    created_by: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    slug: string
                    title: string
                    description?: string | null
                    difficulty?: string | null
                    cover_url?: string | null
                    published?: boolean
                    metadata?: Json
                    created_by?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    slug?: string
                    title?: string
                    description?: string | null
                    difficulty?: string | null
                    cover_url?: string | null
                    published?: boolean
                    metadata?: Json
                    created_by?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            enrollments: {
                Row: {
                    id: string
                    user_id: string
                    course_id: string
                    enrolled_at: string
                    status: string
                    progress: Json
                    updated_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    course_id: string
                    enrolled_at?: string
                    status?: string
                    progress?: Json
                    updated_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    course_id?: string
                    enrolled_at?: string
                    status?: string
                    progress?: Json
                    updated_at?: string
                }
            }
        }
    }
}
