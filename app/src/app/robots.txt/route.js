/**
 * Dynamic robots.txt Generator
 * Single Responsibility: Generates robots.txt for SEO
 * Security: Validates and sanitizes content
 */

/**
 * Generate robots.txt content
 * @param {string} baseUrl - Base URL of the site
 * @param {Array} disallowedPaths - Paths to disallow
 * @returns {string} robots.txt content
 */
function generateRobotsTxt(baseUrl, disallowedPaths = []) {
  const defaultDisallowed = [
    '/api/',
    '/admin/',
    '/auth/',
    '/_next/',
    '/private/',
    '/temp/',
    '*.json',
    '*.xml',    
  ];

  const allDisallowed = [...defaultDisallowed, ...disallowedPaths];
  
  // Remove duplicates and sort
  const uniqueDisallowed = [...new Set(allDisallowed)].sort();

  // Build robots.txt content
  let robotsTxt = `User-agent: *
`;

  // Add disallowed paths
  uniqueDisallowed.forEach(path => {
    robotsTxt += `Disallow: ${path}
`;
  });

  // Allow specific important paths
  robotsTxt += `
Allow: /sitemap.xml
Allow: /gsslogo_simple.png
Allow: /_next/static/
Allow: /api/auth/
`;

  // Add sitemap reference
  robotsTxt += `
Sitemap: ${baseUrl}/sitemap.xml
`;

  // Add specific rules for different bots
  robotsTxt += `
# Googlebot specific rules
User-agent: Googlebot
Allow: /
Crawl-delay: 1

# Bingbot specific rules  
User-agent: Bingbot
Allow: /
Crawl-delay: 1

# Facebook crawler
User-agent: facebookexternalhit
Allow: /
Crawl-delay: 2

# Twitter crawler
User-agent: Twitterbot
Allow: /
Crawl-delay: 2

# Block bad bots
User-agent: AhrefsBot
Disallow: /

User-agent: MJ12bot
Disallow: /

User-agent: DotBot
Disallow: /

User-agent: SemrushBot
Disallow: /
`;

  return robotsTxt;
}

/**
 * Sanitize path for robots.txt
 * @param {string} path - Path to sanitize
 * @returns {string} Sanitized path
 */
function sanitizePath(path) {
  if (!path || typeof path !== 'string') {
    return '';
  }
  
  return path
    .replace(/[<>]/g, '') // Remove HTML tags
    .replace(/[\r\n]/g, '') // Remove line breaks
    .trim()
    .substring(0, 100); // Limit length
}

/**
 * Get environment-specific configuration
 * @returns {object} Configuration object
 */
function getRobotsConfig() {
  const isProduction = process.env.NODE_ENV === 'production';
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://triada.gr';
  
  // Environment-specific disallowed paths
  const environmentDisallowed = isProduction ? [] : [
    '/dev/',
    '/test/',
    '/debug/',
  ];

  return {
    baseUrl,
    disallowedPaths: environmentDisallowed,
    allowAll: isProduction, // Only allow all crawling in production
  };
}

/**
 * GET handler for robots.txt
 */
export async function GET(request) {
  try {
    const config = getRobotsConfig();
    const { baseUrl, disallowedPaths, allowAll } = config;

    // If not in production, be more restrictive
    if (!allowAll) {
      const restrictiveRobots = `User-agent: *
Disallow: /

# Development/Staging environment
# Contact admin for access
`;
      
      return new Response(restrictiveRobots, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain',
          'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
      });
    }

    // Get dynamic disallowed paths from database (if needed)
    let dynamicDisallowedPaths = [];
    
    try {
      // You could fetch from database if you have dynamic paths to block
      // const db = await getDatabase();
      // const blockedPaths = await db.collection('blocked_paths').find({}).toArray();
      // dynamicDisallowedPaths = blockedPaths.map(item => sanitizePath(item.path));
    } catch (error) {
      console.error('Error fetching dynamic disallowed paths:', error);
    }

    // Combine all disallowed paths
    const allDisallowedPaths = [...disallowedPaths, ...dynamicDisallowedPaths]
      .map(path => sanitizePath(path))
      .filter(path => path.length > 0);

    // Generate robots.txt
    const robotsTxt = generateRobotsTxt(baseUrl, allDisallowedPaths);

    // Return robots.txt response
    return new Response(robotsTxt, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600', // Cache for 1 hour
      },
    });
  } catch (error) {
    console.error('Error generating robots.txt:', error);
    
    // Fallback robots.txt
    const fallbackRobots = `User-agent: *
Disallow: /

# Error generating robots.txt - contact admin
`;
    
    return new Response(fallbackRobots, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'public, max-age=300, s-maxage=300', // Cache for 5 minutes on error
      },
    });
  }
}

/**
 * POST handler for robots.txt updates
 * Can be called by admin to update disallowed paths
 */
export async function POST(request) {
  try {
    // Verify admin access
    const authHeader = request.headers.get('authorization');
    const adminSecret = process.env.ROBOTS_ADMIN_SECRET;
    
    if (!adminSecret || authHeader !== `Bearer ${adminSecret}`) {
      return new Response('Unauthorized', { status: 401 });
    }

    // Parse request body
    const body = await request.json();
    const { disallowedPaths = [] } = body;

    // Validate and sanitize paths
    const sanitizedPaths = disallowedPaths
      .map(path => sanitizePath(path))
      .filter(path => path.length > 0);

    // Generate updated robots.txt
    const config = getRobotsConfig();
    const robotsTxt = generateRobotsTxt(config.baseUrl, sanitizedPaths);

    return new Response(JSON.stringify({
      success: true,
      updatedPaths: sanitizedPaths,
      robotsTxt,
      updatedAt: new Date().toISOString(),
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error updating robots.txt:', error);
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to update robots.txt',
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}


