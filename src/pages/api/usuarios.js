import { Pool } from 'pg';

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'tu_basedatos',
  password: 'tu_password',
  port: 5432,
});

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM usuarios');

    return new Response(JSON.stringify(result.rows), {
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}