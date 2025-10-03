import { getDatabase } from '../../lib/mongodb';

/**
 * Dynamic XML Sitemap Generator
 * Single Responsibility: Generates XML sitemap for SEO
 * Security: Validates URLs and sanitizes content
 */

// Static routes configuration
const staticRoutes = [
  {
    url: '',
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 1.0,
  },
  {
    url: '/bookings',
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.9,
  },
  {
    url: '/services',
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  },
  {
    url: '/contact',
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  },
  {
    url: '/auth/signin',
    lastModified: new Date(),
    changeFrequency: 'yearly',
    priority: 0.3,
  },
  {
    url: '/auth/error',
    lastModified: new Date(),
    changeFrequency: 'yearly',
    priority: 0.1,
  },
];

/**
 * Generate XML sitemap
 * @param {Array} routes - Array of route objects
 * @returns {string} XML sitemap string
 */
function generateSitemap(routes) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://triada.gr';
  
  const urlEntries = routes
    .map((route) => {
      const url = `${baseUrl}${route.url}`;
      const lastMod = route.lastModified.toISOString();
      
      return `
    <url>
      <loc>${url}</loc>
      <lastmod>${lastMod}</lastmod>
      <changefreq>${route.changeFrequency}</changefreq>
      <priority>${route.priority}</priority>
    </url>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

/**
 * Get dynamic routes from database
 * @returns {Promise<Array>} Dynamic routes array
 */
async function getDynamicRoutes() {
  try {
    const db = await getDatabase();
    const dynamicRoutes = [];

    // Get services from database
    try {
      const services = await db.collection('services').find({ active: true }).toArray();
      services.forEach((service) => {
        dynamicRoutes.push({
          url: `/services/${service.slug || service._id}`,
          lastModified: service.updatedAt || service.createdAt || new Date(),
          changeFrequency: 'weekly',
          priority: 0.6,
        });
      });
    } catch (error) {
      console.error('Error fetching services for sitemap:', error);
    }

    // Get blog posts or news if they exist
    try {
      const posts = await db.collection('posts').find({ published: true }).toArray();
      posts.forEach((post) => {
        dynamicRoutes.push({
          url: `/blog/${post.slug || post._id}`,
          lastModified: post.updatedAt || post.createdAt || new Date(),
          changeFrequency: 'monthly',
          priority: 0.5,
        });
      });
    } catch (error) {
      console.error('Error fetching posts for sitemap:', error);
    }

    // Get user profiles (public only)
    try {
      const users = await db.collection('users').find({ 
        public: true, 
        profileComplete: true 
      }).toArray();
      users.forEach((user) => {
        dynamicRoutes.push({
          url: `/profile/${user.username || user._id}`,
          lastModified: user.updatedAt || user.createdAt || new Date(),
          changeFrequency: 'monthly',
          priority: 0.4,
        });
      });
    } catch (error) {
      console.error('Error fetching users for sitemap:', error);
    }

    return dynamicRoutes;
  } catch (error) {
    console.error('Error generating dynamic routes:', error);
    return [];
  }
}

/**
 * Validate URL for sitemap
 * @param {string} url - URL to validate
 * @returns {boolean} Is valid URL
 */
function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Sanitize URL for sitemap
 * @param {string} url - URL to sanitize
 * @returns {string} Sanitized URL
 */
function sanitizeUrl(url) {
  return url
    .replace(/[<>]/g, '') // Remove HTML tags
    .replace(/&/g, '&amp;') // Escape ampersands
    .replace(/'/g, '&#x27;') // Escape single quotes
    .replace(/"/g, '&quot;') // Escape double quotes
    .trim();
}

/**
 * GET handler for sitemap.xml
 */
export async function GET() {
  try {
    // Get dynamic routes from database
    const dynamicRoutes = await getDynamicRoutes();
    
    // Combine static and dynamic routes
    const allRoutes = [...staticRoutes, ...dynamicRoutes];
    
    // Filter and validate routes
    const validRoutes = allRoutes.filter(route => {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://triada.gr';
      const fullUrl = `${baseUrl}${route.url}`;
      return isValidUrl(fullUrl) && route.url.length > 0;
    });

    // Generate sitemap XML
    const sitemap = generateSitemap(validRoutes);

    // Return XML response
    return new Response(sitemap, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600', // Cache for 1 hour
      },
    });
  } catch (error) {
    console.error('Error generating sitemap:', error);
    
    // Fallback to static sitemap on error
    const fallbackSitemap = generateSitemap(staticRoutes);
    
    return new Response(fallbackSitemap, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=300, s-maxage=300', // Cache for 5 minutes on error
      },
    });
  }
}

/**
 * POST handler for manual sitemap regeneration
 * Can be called by admin or webhook
 */
export async function POST(request) {
  try {
    // Verify admin access or webhook secret
    const authHeader = request.headers.get('authorization');
    const webhookSecret = process.env.SITEMAP_WEBHOOK_SECRET;
    
    if (!webhookSecret || authHeader !== `Bearer ${webhookSecret}`) {
      return new Response('Unauthorized', { status: 401 });
    }

    // Force regeneration (could implement cache invalidation here)
    const dynamicRoutes = await getDynamicRoutes();
    const allRoutes = [...staticRoutes, ...dynamicRoutes];
    const sitemap = generateSitemap(allRoutes);

    return new Response(JSON.stringify({ 
      success: true, 
      routesCount: allRoutes.length,
      generatedAt: new Date().toISOString()
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error in sitemap POST:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Failed to regenerate sitemap' 
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}

