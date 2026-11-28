import type { APIRoute, GetStaticPaths } from 'astro';
import { garlandSvg } from '../../lib/art/garland';

// Builds /art/garland-8.svg, the left corner branch on the Christmas page.
// (The right one is inlined in the page.)
export const getStaticPaths = (() => [{ params: { seed: '8' } }]) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) =>
  new Response(garlandSvg(Number(params.seed)), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
