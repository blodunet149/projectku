/**
 * Cloudflare Worker - Dasar Proyek
 * File ini menggunakan konfigurasi dari wrangler.toml
 */

// Fungsi utama untuk menangani permintaan
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // Endpoint dasar
    if (url.pathname === '/') {
      return new Response(JSON.stringify({
        message: "Cloudflare Worker Berjalan!",
        environment: env.ENVIRONMENT,
        timestamp: new Date().toISOString(),
        path: url.pathname
      }), {
        headers: { 'Content-Type': 'application/json' },
        status: 200
      });
    }
    
    // Endpoint untuk informasi konfigurasi (hanya untuk development)
    else if (url.pathname === '/config' && env.ENVIRONMENT === 'development') {
      return new Response(JSON.stringify({
        accountId: env.CLOUDFLARE_ACCOUNT_ID,
        zoneId: env.CLOUDFLARE_ZONE_ID,
        environment: env.ENVIRONMENT
      }, null, 2), {
        headers: { 'Content-Type': 'application/json' },
        status: 200
      });
    }
    
    // Endpoint untuk info permintaan
    else if (url.pathname === '/info') {
      return new Response(JSON.stringify({
        url: request.url,
        method: request.method,
        headers: [...request.headers.entries()],
        cf: request.cf || 'Not available'
      }, null, 2), {
        headers: { 'Content-Type': 'application/json' },
        status: 200
      });
    }
    
    // Endpoint untuk health check
    else if (url.pathname === '/health') {
      return new Response(JSON.stringify({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: Math.floor(ctx.waitUntil ? Date.now() / 1000 : 0)
      }), {
        headers: { 'Content-Type': 'application/json' },
        status: 200
      });
    }
    
    // Jika path tidak ditemukan
    return new Response(JSON.stringify({
      error: 'Not Found',
      message: `Endpoint ${url.pathname} tidak ditemukan`,
      availableEndpoints: ['/', '/info', '/health']
    }), {
      headers: { 'Content-Type': 'application/json' },
      status: 404
    });
  }
};

// Contoh fungsi tambahan untuk penggunaan Cloudflare R2 atau D1 jika diperlukan
export async function handleRequest(request, env) {
  // Contoh: menggunakan Cloudflare R2
  // const object = await env.MY_BUCKET.get('filename.txt');
  // return new Response(object.body);
  
  return new Response('Custom handler');
}