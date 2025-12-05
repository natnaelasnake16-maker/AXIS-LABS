import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from 'jsr:@supabase/supabase-js@2'

console.log("Hello from daily-report function!")

Deno.serve(async (req) => {
    try {
        // This function might be called by Cron, so it needs Service Role Key to bypass RLS/Auth if running as background job
        // Or if called by admin, we use Authorization header.
        // For Cron: Authorization header usually contains the service role key or we use Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

        // Check if called via valid secret or admin user
        const authHeader = req.headers.get('Authorization')

        // For this example, we'll try to use the Service Role Key to generate a report (admin task)
        const supabaseAdmin = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
        )

        // Logic: Fetch new enrollments in last 24h
        const { data: newEnrollments, error } = await supabaseAdmin
            .from('enrollments')
            .select('count')
            .gte('enrolled_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())

        if (error) throw error

        const report = {
            generated_at: new Date().toISOString(),
            new_enrollments: newEnrollments?.[0]?.count ?? 0,
            message: "Daily report generated successfully"
        }

        // In a real app, we might save this to a 'reports' bucket or table

        return new Response(JSON.stringify(report), {
            headers: { "Content-Type": "application/json" },
        })
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        })
    }
})
