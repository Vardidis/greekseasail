import { UAParser } from 'ua-parser-js';
import { useState, useEffect } from 'react';

/**
 * Device Detection Utility
 * Follows Single Responsibility Principle - only handles device detection
 */
export class DeviceDetector {
  constructor() {
    this.parser = new UAParser();
    this.result = this.parser.getResult();
  }

  /**
   * Determines if the current device is mobile
   * @returns {boolean}
   */
  isMobile() {
    const device = this.result.device;
    return device.type === 'mobile' || device.type === 'tablet';
  }

  /**
   * Determines if the current device is desktop
   * @returns {boolean}
   */
  isDesktop() {
    return !this.isMobile();
  }

  /**
   * Gets the device type as string
   * @returns {string} 'mobile' | 'desktop'
   */
  getDeviceType() {
    return this.isMobile() ? 'mobile' : 'desktop';
  }

  /**
   * Gets detailed device information
   * @returns {object}
   */
  getDeviceInfo() {
    return {
      type: this.getDeviceType(),
      browser: this.result.browser.name,
      os: this.result.os.name,
      device: this.result.device.model || 'Unknown',
      isMobile: this.isMobile(),
      isDesktop: this.isDesktop()
    };
  }

  /**
   * Gets screen size category based on user agent
   * @returns {string} 'xs' | 'sm' | 'md' | 'lg' | 'xl'
   */
  getScreenSizeCategory() {
    if (this.isMobile()) {
      return this.result.device.type === 'tablet' ? 'md' : 'xs';
    }
    return 'lg';
  }
}

/**
 * Hook for device detection in React components
 * Handles hydration properly by using useEffect
 * @param {string} userAgent - Optional user agent string
 * @returns {object} Device information
 */
export const useDeviceDetection = (userAgent = '') => {
  // Use window.innerWidth for instant detection
  const getInitialDevice = () => {
    if (typeof window === 'undefined') {
      return {
        isMobile: false,
        isDesktop: true,
        deviceType: 'desktop',
        deviceInfo: {
          type: 'desktop',
          browser: 'Unknown',
          os: 'Unknown',
          device: 'Unknown',
          isMobile: false,
          isDesktop: true
        },
        screenSize: 'lg'
      };
    }
    
    // Quick detection based on screen width
    const isMobile = window.innerWidth < 900;
    
    return {
      isMobile,
      isDesktop: !isMobile,
      deviceType: isMobile ? 'mobile' : 'desktop',
      deviceInfo: {
        type: isMobile ? 'mobile' : 'desktop',
        browser: 'Unknown',
        os: 'Unknown',
        device: 'Unknown',
        isMobile,
        isDesktop: !isMobile
      },
      screenSize: isMobile ? 'xs' : 'lg'
    };
  };

  const [deviceInfo, setDeviceInfo] = useState(getInitialDevice);

  useEffect(() => {
    // Refine detection with UAParser for accuracy
    if (typeof window !== 'undefined') {
      const parser = new UAParser(userAgent);
      const result = parser.getResult();
      
      const isMobile = result.device.type === 'mobile' || result.device.type === 'tablet' || window.innerWidth < 900;
      
      setDeviceInfo({
        isMobile,
        isDesktop: !isMobile,
        deviceType: isMobile ? 'mobile' : 'desktop',
        deviceInfo: {
          type: isMobile ? 'mobile' : 'desktop',
          browser: result.browser.name,
          os: result.os.name,
          device: result.device.model || 'Unknown',
          isMobile,
          isDesktop: !isMobile
        },
        screenSize: isMobile ? (result.device.type === 'tablet' ? 'md' : 'xs') : 'lg'
      });
    }
  }, [userAgent]);

  return deviceInfo;
};

/**
 * Server-side device detection utility
 * @param {string} userAgent - User agent string from request headers
 * @returns {object} Device information
 */
export const detectDeviceFromUserAgent = (userAgent) => {
  const parser = new UAParser(userAgent);
  const result = parser.getResult();
  
  const isMobile = result.device.type === 'mobile' || result.device.type === 'tablet';
  
  return {
    isMobile,
    isDesktop: !isMobile,
    deviceType: isMobile ? 'mobile' : 'desktop',
    deviceInfo: {
      type: isMobile ? 'mobile' : 'desktop',
      browser: result.browser.name,
      os: result.os.name,
      device: result.device.model || 'Unknown',
      isMobile,
      isDesktop: !isMobile
    }
  };
};
