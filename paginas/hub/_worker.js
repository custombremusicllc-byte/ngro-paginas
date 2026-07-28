/**
 * ngro.store hub router — routes subdomains to subfolders
 * Injects Cloudflare Web Analytics into all HTML responses
 */

const ANALYTICS_TAG = `<!-- Cloudflare Web Analytics --><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"a48fc65c5ebe49acbac33fd4d0adb381"}'></script><!-- End Cloudflare Web Analytics -->`;

function injectAnalytics(html) {
  // Find </body> and inject before it
  const idx = html.lastIndexOf('</body>');
  if (idx !== -1) {
    return html.slice(0, idx) + ANALYTICS_TAG + html.slice(idx);
  }
  // No body tag? Inject before </html>
  const idx2 = html.lastIndexOf('</html>');
  if (idx2 !== -1) {
    return html.slice(0, idx2) + ANALYTICS_TAG + html.slice(idx2);
  }
  return html + ANALYTICS_TAG;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const hostname = url.hostname;
    
    const SITES = {
      'finanai.ngro.store': '/finanai/',
      'aurumvault.ngro.store': '/aurumvault/',
      'gildedecho.ngro.store': '/gildedecho/',
      'nebulafortune.ngro.store': '/nebulafortune/',
      'pulsetrade.ngro.store': '/pulsetrade/',
      'redcarpetintel.ngro.store': '/redcarpetintel/',
      'signalfoundry.ngro.store': '/signalfoundry/',
      'soundwealth.ngro.store': '/soundwealth/',
      'syntaxwealth.ngro.store': '/syntaxwealth/',
      'tradevibe.ngro.store': '/tradevibe/',
      'wealthnode.ngro.store': '/wealthnode/',
      'cpa-landing.ngro.store': '/cpa-landing/',
      'vi-financiera.ngro.store': '/vi-financiera/',
      'p2e.ngro.store': '/',
    };

    const prefix = SITES[hostname];
    if (prefix) {
      let path = url.pathname;
      if (path === '/' || path === '') path = '/index.html';
      const newUrl = new URL(prefix.replace(/\/$/, '') + path, url.origin);
      const response = await env.ASSETS.fetch(newUrl);
      
      // Inject analytics into HTML
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('text/html')) {
        const html = await response.text();
        return new Response(injectAnalytics(html), {
          status: response.status,
          statusText: response.statusText,
          headers: response.headers
        });
      }
      return response;
    }

    // Default root
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('text/html')) {
      const html = await response.text();
      return new Response(injectAnalytics(html), {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers
      });
    }
    return response;
  }
};
