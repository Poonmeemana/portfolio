import "server-only"; // stops this file from ever being sent to the browser
import postgres from "postgres";

// The connection to the Supabase (PostgreSQL) database.
//
// DATABASE_URL holds the address and the password. It is stored in .env.local
// on this computer and in Vercel's settings, never in the code.

function connect() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is missing. Add it to .env.local (and to Vercel for the live site).");
  }
  const isLocal = ["localhost", "127.0.0.1"].includes(new URL(url).hostname);

  return postgres(url, {
    ssl: isLocal ? false : "require", // encrypt everything sent over the internet
    prepare: false, // Supabase's transaction pooler (port 6543) needs this off
    max: 1, // one connection is enough: we only run a few small queries
    // Wait for each answer before sending the next query. Without this, queries
    // sent together get stuck in the transaction pooler and the build hangs.
    max_pipeline: 1,
    idle_timeout: 5, // close it after 5 unused seconds, so the build can finish
  });
}

let connection: ReturnType<typeof connect> | undefined;

/** Connects the first time it is called, then reuses the same connection. */
export function db() {
  connection ??= connect();
  return connection;
}
