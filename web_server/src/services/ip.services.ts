// import express, { Request, Response } from 'express';
// import { IncomingMessage } from 'http';

// // Method 1: Express.js middleware and route handler
// // export function getClientIP(req: Request): string | undefined {
// //   // Check various headers for the real IP
// //   const forwarded = req.headers['x-forwarded-for'] as string;
// //   const realIP = req.headers['x-real-ip'] as string;
// //   const cfConnectingIP = req.headers['cf-connecting-ip'] as string; // Cloudflare
// //   const remoteAddress = req.connection?.remoteAddress || req.socket?.remoteAddress;
  
// //   // Priority order: CF -> X-Real-IP -> X-Forwarded-For -> Remote Address
// //   let clientIP: string | undefined;
  
// //   if (cfConnectingIP) {
// //     clientIP = cfConnectingIP;
// //   } else if (realIP) {
// //     clientIP = realIP;
// //   } else if (forwarded) {
// //     // X-Forwarded-For can contain multiple IPs, take the first one
// //     clientIP = forwarded.split(',')[0].trim();
// //   } else if (remoteAddress) {
// //     clientIP = remoteAddress;
// //   }
  
// //   // Remove IPv6 prefix if present
// //   if (clientIP && clientIP.startsWith('::ffff:')) {
// //     clientIP = clientIP.substring(7);
// //   }
  
// //   return clientIP;
// // }
// export function getClientIPComprehensive(req: Request): {
//   ip: string | undefined;
//   source: string;
//   allIPs: string[];
// } {
//   const headers = req.headers;
//   const connection = req.connection || req.socket;
  
//   // All possible IP sources
//   const ipSources = [
//     { key: 'cf-connecting-ip', value: headers['cf-connecting-ip'] as string, name: 'Cloudflare' },
//     { key: 'x-real-ip', value: headers['x-real-ip'] as string, name: 'X-Real-IP' },
//     { key: 'x-forwarded-for', value: headers['x-forwarded-for'] as string, name: 'X-Forwarded-For' },
//     { key: 'x-client-ip', value: headers['x-client-ip'] as string, name: 'X-Client-IP' },
//     { key: 'x-forwarded', value: headers['x-forwarded'] as string, name: 'X-Forwarded' },
//     { key: 'x-cluster-client-ip', value: headers['x-cluster-client-ip'] as string, name: 'X-Cluster-Client-IP' },
//     { key: 'forwarded-for', value: headers['forwarded-for'] as string, name: 'Forwarded-For' },
//     { key: 'forwarded', value: headers['forwarded'] as string, name: 'Forwarded' },
//     { key: 'remote-addr', value: connection?.remoteAddress, name: 'Remote Address' }
//   ];
  
//   const allIPs: string[] = [];
//   let finalIP: string | undefined;
//   let source = 'unknown';
  
//   for (const ipSource of ipSources) {
//     if (ipSource.value) {
//       let ips: string[];
      
//       // Handle comma-separated IPs
//       if (typeof ipSource.value === 'string' && ipSource.value.includes(',')) {
//         ips = ipSource.value.split(',').map(ip => ip.trim());
//       } else {
//         ips = [ipSource.value.toString().trim()];
//       }
      
//       // Clean and validate IPs
//       const cleanIPs = ips
//         .map(ip => ip.startsWith('::ffff:') ? ip.substring(7) : ip)
//         .filter(ip => isValidIP(ip));
      
//       allIPs.push(...cleanIPs);
      
//       // Use the first valid IP found
//       if (!finalIP && cleanIPs.length > 0) {
//         finalIP = cleanIPs[0];
//         source = ipSource.name;
//       }
//     }
//   }
  
//   return {
//     ip: finalIP,
//     source,
//     allIPs: [...new Set(allIPs)] // Remove duplicates
//   };
// }

// // Utility function to validate IP addresses
// function isValidIP(ip: string): boolean {
//   // IPv4 regex
//   const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
//   // IPv6 regex (simplified)
//   const ipv6Regex = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$|^::1$|^::/;
  
//   return ipv4Regex.test(ip) || ipv6Regex.test(ip);
// }

import express, { Request, Response, NextFunction } from 'express';
import { IncomingMessage } from 'http';
import net from 'net';

interface ClientIPInfo {
  ip: string | null;
  isPublic: boolean;
  source: string;
  allIPs: string[];
  isIPv6: boolean;
}

/**
 * Extract client's public IP from request headers and connection info
 */
export function getClientPublicIP(req: Request | IncomingMessage): ClientIPInfo {
  const headers = req.headers;
  let remoteAddress: string | undefined;
  
  // Get remote address based on request type
  if ('connection' in req) {
    remoteAddress = (req as Request).connection?.remoteAddress || 
                   (req as Request).socket?.remoteAddress;
  } else {
    remoteAddress = (req as IncomingMessage).socket?.remoteAddress;
  }

  // Priority-ordered list of IP sources
  const ipSources = [
    { header: 'cf-connecting-ip', name: 'Cloudflare' },
    { header: 'x-real-ip', name: 'X-Real-IP' },
    { header: 'x-forwarded-for', name: 'X-Forwarded-For' },
    { header: 'x-client-ip', name: 'X-Client-IP' },
    { header: 'x-cluster-client-ip', name: 'X-Cluster-Client-IP' },
    { header: 'forwarded-for', name: 'Forwarded-For' },
    { header: 'forwarded', name: 'Forwarded' },
  ];

  const allDetectedIPs: string[] = [];
  let clientIP: string | null = null;
  let source = 'unknown';

  // Check headers first
  for (const { header, name } of ipSources) {
    const headerValue = headers[header] as string;
    if (headerValue) {
      const ips = parseIPsFromHeader(headerValue);
      allDetectedIPs.push(...ips);
      
      // Use first public IP found
      if (!clientIP) {
        const publicIP = ips.find(ip => isPublicIP(ip));
        if (publicIP) {
          clientIP = publicIP;
          source = name;
        }
      }
    }
  }

  // Fallback to connection remote address
  if (!clientIP && remoteAddress) {
    const cleanIP = cleanIPv6Mapping(remoteAddress);
    allDetectedIPs.push(cleanIP);
    if (isPublicIP(cleanIP)) {
      clientIP = cleanIP;
      source = 'Direct Connection';
    }
  }

  // If no public IP found, use the first available IP
  if (!clientIP && allDetectedIPs.length > 0) {
    clientIP = allDetectedIPs[0];
    source = 'First Available';
  }

  return {
    ip: clientIP,
    isPublic: clientIP ? isPublicIP(clientIP) : false,
    source,
    allIPs: [...new Set(allDetectedIPs)], // Remove duplicates
    isIPv6: clientIP ? net.isIPv6(clientIP) : false
  };
}

/**
 * Parse IPs from header value (handles comma-separated values)
 */
function parseIPsFromHeader(headerValue: string): string[] {
  if (!headerValue) return [];
  
  return headerValue
    .split(',')
    .map(ip => cleanIPv6Mapping(ip.trim()))
    .filter(ip => net.isIP(ip));
}

/**
 * Remove IPv6-to-IPv4 mapping prefix
 */
function cleanIPv6Mapping(ip: string): string {
  if (ip.startsWith('::ffff:')) {
    return ip.substring(7);
  }
  return ip;
}

/**
 * Check if an IP address is public (not private/local)
 */
function isPublicIP(ip: string): boolean {
  if (!net.isIP(ip)) return false;

  // IPv4 private ranges
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    
    // 10.0.0.0/8
    if (parts[0] === 10) return false;
    
    // 172.16.0.0/12
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return false;
    
    // 192.168.0.0/16
    if (parts[0] === 192 && parts[1] === 168) return false;
    
    // 127.0.0.0/8 (loopback)
    if (parts[0] === 127) return false;
    
    // 169.254.0.0/16 (link-local)
    if (parts[0] === 169 && parts[1] === 254) return false;
    
    // 0.0.0.0/8
    if (parts[0] === 0) return false;
    
    return true;
  }

  // IPv6 private ranges
  if (net.isIPv6(ip)) {
    const lowerIP = ip.toLowerCase();
    
    // Loopback
    if (lowerIP === '::1') return false;
    
    // Link-local (fe80::/10)
    if (lowerIP.startsWith('fe80:')) return false;
    
    // Unique local (fc00::/7)
    if (lowerIP.startsWith('fc') || lowerIP.startsWith('fd')) return false;
    
    // Multicast (ff00::/8)
    if (lowerIP.startsWith('ff')) return false;
    
    return true;
  }

  return false;
}

/**
 * Express middleware to attach client IP info to request
 */
export function clientIPMiddleware(req: Request, res: Response, next: NextFunction): void {
  const ipInfo = getClientPublicIP(req);
  
  // Extend Request interface
  (req as any).clientIP = ipInfo.ip;
  (req as any).clientIPInfo = ipInfo;
  
  next();
}

/**
 * Get only the public IP (simple version)
 */
export function getPublicIPOnly(req: Request | IncomingMessage): string | null {
  const ipInfo = getClientPublicIP(req);
  return ipInfo.isPublic ? ipInfo.ip : null;
}