import { getDatabase } from './mongodb';

/**
 * Sitemap and SEO Utilities
 * Single Responsibility: Handles sitemap and robots.txt management
 * Security: Validates and sanitizes all URLs and paths
 */

/**
 * Generate sitemap URL entry
 * @param {object} route - Route configuration
 * @param {string} baseUrl - Base URL
 * @returns {string} XML URL entry
 */
export const generateSitemapUrlEntry = (route, baseUrl) => {
  const url = `${baseUrl}${route.url}`;
  const lastMod = route.lastModified.toISOString();
  
  return `
    <url>
      <loc>${url}</loc>
      <lastmod>${lastMod}</lastmod>
      <changefreq>${route.changeFrequency}</changefreq>
      <priority>${route.priority}</priority>
    </url>`;
};

/**
 * Validate sitemap URL
 * @param {string} url - URL to validate
 * @returns {boolean} Is valid URL
 */
export const validateSitemapUrl = (url) => {
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'https:' || urlObj.protocol === 'http:';
  } catch {
    return false;
  }
};

/**
 * Sanitize URL for sitemap
 * @param {string} url - URL to sanitize
 * @returns {string} Sanitized URL
 */
export const sanitizeSitemapUrl = (url) => {
  if (!url || typeof url !== 'string') {
    return '';
  }
  
  return url
    .replace(/[<>]/g, '') // Remove HTML tags
    .replace(/&/g, '&amp;') // Escape ampersands
    .replace(/'/g, '&#x27;') // Escape single quotes
    .replace(/"/g, '&quot;') // Escape double quotes
    .trim()
    .substring(0, 2048); // URL length limit
};

/**
 * Get dynamic routes from database
 * @param {Array} collections - Collections to fetch routes from
 * @returns {Promise<Array>} Dynamic routes
 */
export const getDynamicSitemapRoutes = async (collections = []) => {
  try {
    const db = await getDatabase();
    const dynamicRoutes = [];

    // Services collection
    if (collections.includes('services')) {
      try {
        const services = await db.collection('services').find({ 
          active: true,
          public: true 
        }).toArray();
        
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
    }

    // Blog/Posts collection
    if (collections.includes('posts')) {
      try {
        const posts = await db.collection('posts').find({ 
          published: true,
          public: true 
        }).toArray();
        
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
    }

    // User profiles collection
    if (collections.includes('users')) {
      try {
        const users = await db.collection('users').find({ 
          public: true,
          profileComplete: true,
          verified: true 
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
    }

    // Bookings collection (public events only)
    if (collections.includes('bookings')) {
      try {
        const bookings = await db.collection('bookings').find({ 
          public: true,
          status: 'confirmed' 
        }).toArray();
        
        bookings.forEach((booking) => {
          dynamicRoutes.push({
            url: `/events/${booking.slug || booking._id}`,
            lastModified: booking.updatedAt || booking.createdAt || new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
          });
        });
      } catch (error) {
        console.error('Error fetching bookings for sitemap:', error);
      }
    }

    return dynamicRoutes;
  } catch (error) {
    console.error('Error generating dynamic routes:', error);
    return [];
  }
};

/**
 * Generate sitemap index for multiple sitemaps
 * @param {Array} sitemaps - Array of sitemap objects
 * @returns {string} XML sitemap index
 */
export const generateSitemapIndex = (sitemaps) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://triada.gr';
  
  const sitemapEntries = sitemaps
    .map((sitemap) => `
    <sitemap>
      <loc>${baseUrl}${sitemap.url}</loc>
      <lastmod>${sitemap.lastModified.toISOString()}</lastmod>
    </sitemap>`)
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</sitemapindex>`;
};

/**
 * Update sitemap in database for tracking
 * @param {object} sitemapData - Sitemap metadata
 * @returns {Promise<boolean>} Success status
 */
export const updateSitemapRecord = async (sitemapData) => {
  try {
    const db = await getDatabase();
    
    await db.collection('sitemap_logs').insertOne({
      ...sitemapData,
      createdAt: new Date(),
      type: 'sitemap_generation',
    });
    
    return true;
  } catch (error) {
    console.error('Error updating sitemap record:', error);
    return false;
  }
};

/**
 * Get robots.txt configuration from database
 * @returns {Promise<object>} Robots configuration
 */
export const getRobotsConfigFromDB = async () => {
  try {
    const db = await getDatabase();
    
    const config = await db.collection('robots_config').findOne({ 
      active: true 
    });
    
    return config || {
      disallowedPaths: [],
      allowedPaths: [],
      crawlDelays: {},
      customRules: [],
    };
  } catch (error) {
    console.error('Error fetching robots config:', error);
    return {
      disallowedPaths: [],
      allowedPaths: [],
      crawlDelays: {},
      customRules: [],
    };
  }
};

/**
 * Update robots.txt configuration in database
 * @param {object} config - New configuration
 * @returns {Promise<boolean>} Success status
 */
export const updateRobotsConfig = async (config) => {
  try {
    const db = await getDatabase();
    
    await db.collection('robots_config').updateOne(
      { active: true },
      { 
        $set: {
          ...config,
          updatedAt: new Date(),
        }
      },
      { upsert: true }
    );
    
    return true;
  } catch (error) {
    console.error('Error updating robots config:', error);
    return false;
  }
};

/**
 * Log robots.txt access
 * @param {string} userAgent - User agent string
 * @param {string} ip - IP address
 * @returns {Promise<void>}
 */
export const logRobotsAccess = async (userAgent, ip) => {
  try {
    const db = await getDatabase();
    
    await db.collection('robots_access_logs').insertOne({
      userAgent: userAgent?.substring(0, 500), // Limit length
      ip: ip?.substring(0, 45), // IPv6 max length
      timestamp: new Date(),
      type: 'robots_access',
    });
  } catch (error) {
    console.error('Error logging robots access:', error);
  }
};

/**
 * Get sitemap statistics
 * @returns {Promise<object>} Sitemap statistics
 */
export const getSitemapStats = async () => {
  try {
    const db = await getDatabase();
    
    const [totalUrls, lastGenerated, accessLogs] = await Promise.all([
      db.collection('sitemap_logs').countDocuments(),
      db.collection('sitemap_logs').findOne(
        {},
        { sort: { createdAt: -1 } }
      ),
      db.collection('robots_access_logs').countDocuments({
        timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
      })
    ]);
    
    return {
      totalGenerations: totalUrls,
      lastGenerated: lastGenerated?.createdAt,
      dailyAccess: accessLogs,
    };
  } catch (error) {
    console.error('Error getting sitemap stats:', error);
    return {
      totalGenerations: 0,
      lastGenerated: null,
      dailyAccess: 0,
    };
  }
};



