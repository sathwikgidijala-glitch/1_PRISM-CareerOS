import type { IncomingMessage, ServerResponse } from 'node:http';
import app from '../server.js';

// Single serverless function backing every /api/* route of the Express app
// in server.ts (analyze-career, auth, github, viva, jd-gap, parent-brief,
// interview, opportunities, copilot, health). vercel.json rewrites all
// /api/* requests here; unknown routes still return the app's JSON 404.
export default function handler(req: IncomingMessage, res: ServerResponse) {
  return (app as unknown as ((
    r: IncomingMessage,
    s: ServerResponse,
  ) => void))(req, res);
}
