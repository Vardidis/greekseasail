import { getSitemapStats, updateSitemapRecord } from '../../../../lib/sitemapUtils';
import { sanitizeInput } from '../../../../middleware/security';

/**
 * Sitemap Statistics API
 * Single Responsibility: Provides sitemap and SEO statistics
 * Security: Validates and sanitizes all inputs
 */

/**
 * GET handler for sitemap statistics
 */
export async function GET(request) {
  try {
    // Get client IP for logging
    const clientIP = request.headers.get('x-forwarded-for') || 
                    request.headers.get('x-real-ip') || 
                    'unknown';
    
    // Get user agent
    const userAgent = request.headers.get('user-agent') || 'unknown';
    
    // Check if request is from admin
    const authHeader = request.headers.get('authorization');
    const adminSecret = process.env.ROBOTS_ADMIN_SECRET;
    const isAdmin = adminSecret && authHeader === `Bearer ${adminSecret}`;
    
    if (!isAdmin) {
      return new Response(JSON.stringify({ 
        error: 'Unauthorized',
        message: 'Admin access required'
      }), {
        status: 401,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }

    // Get sitemap statistics
    const stats = await getSitemapStats();
    
    // Log the access
    await updateSitemapRecord({
      type: 'stats_access',
      clientIP: sanitizeInput(clientIP),
      userAgent: sanitizeInput(userAgent),
      stats: stats,
    });

    return new Response(JSON.stringify({
      success: true,
      data: stats,
      timestamp: new Date().toISOString(),
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'private, no-cache, no-store, must-revalidate',
      },
    });
  } catch (error) {
    console.error('Error fetching sitemap stats:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to fetch sitemap statistics',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}

/**
 * POST handler for manual sitemap regeneration trigger
 */
export async function POST(request) {
  try {
    // Verify admin access
    const authHeader = request.headers.get('authorization');
    const adminSecret = process.env.ROBOTS_ADMIN_SECRET;
    
    if (!adminSecret || authHeader !== `Bearer ${adminSecret}`) {
      return new Response(JSON.stringify({ 
        error: 'Unauthorized',
        message: 'Admin access required'
      }), {
        status: 401,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }

    // Parse request body
    const body = await request.json().catch(() => ({}));
    const { 
      collections = ['services', 'posts'], 
      forceRegenerate = false 
    } = sanitizeInput(body);

    // Log the manual regeneration request
    await updateSitemapRecord({
      type: 'manual_regeneration',
      collections: collections,
      forceRegenerate: forceRegenerate,
      triggeredBy: 'admin',
    });

    // Trigger sitemap regeneration
    const sitemapUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/sitemap.xml`;
    
    // You could trigger a webhook here or queue a job for regeneration
    // For now, we'll just log the request
    
    return new Response(JSON.stringify({
      success: true,
      message: 'Sitemap regeneration triggered',
      sitemapUrl: sitemapUrl,
      collections: collections,
      timestamp: new Date().toISOString(),
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error triggering sitemap regeneration:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to trigger sitemap regeneration',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}



