/** The saved design tokens as JSON at /admin/design.json, for the CMS's design editor. */
import type { APIRoute } from 'astro';
import { getDesign } from '../../lib/content';

export const GET: APIRoute = async () => new Response(JSON.stringify({ tokens: await getDesign() }), { headers: { 'content-type': 'application/json' } });
