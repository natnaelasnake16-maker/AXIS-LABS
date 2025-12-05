import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from 'jsr:@supabase/supabase-js@2'

console.log("Hello from admin-summary function!")

Deno.serve(async (req) => {
    try {
        // Create a Supabase client with the Auth context of the logged in user.
        const authHeader = req.headers.get('Authorization')!
        const supabase = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_ANON_KEY') ?? '',
            { global: { headers: { Authorization: authHeader } } }
        )

        // Call the RPC function we defined in the database
        // This RPC checks for admin role internally, so we can just call it with the user's auth token
        const { data, error } = await supabase.rpc('admin_summary')

        if (error) throw error

        return new Response(JSON.stringify(data), {
            headers: { "Content-Type": "application/json" },
        })
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        })
    }
})
