const { createClient } = require('@supabase/supabase-js')
const supabaseUrl = 'https://powhsslejpffmvoafouf.supabase.co'
const supabaseKey = 'sb_publishable_F-9a7vh5n7jMv_i8-sCNuA_nwKF2-Sq'
const supabase = createClient(supabaseUrl, supabaseKey)
async function obtenerEstudiantes() {
    const { data, error } = await supabase
        .from('estudiantes')
        .select('*')
    if (error) {
        console.log('Error:', error)
    } else {
        console.log('Datos:', data)
    }
}

obtenerEstudiantes()