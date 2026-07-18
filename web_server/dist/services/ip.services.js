"use strict";
// import express, { Request, Response } from 'express';
// import { IncomingMessage } from 'http';
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getClientPublicIP = getClientPublicIP;
exports.clientIPMiddleware = clientIPMiddleware;
exports.getPublicIPOnly = getPublicIPOnly;
const net_1 = __importDefault(require("net"));
/**
 * Extract client's public IP from request headers and connection info
 */
function getClientPublicIP(req) {
    const headers = req.headers;
    let remoteAddress;
    // Get remote address based on request type
    if ('connection' in req) {
        remoteAddress = req.connection?.remoteAddress ||
            req.socket?.remoteAddress;
    }
    else {
        remoteAddress = req.socket?.remoteAddress;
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
    const allDetectedIPs = [];
    let clientIP = null;
    let source = 'unknown';
    // Check headers first
    for (const { header, name } of ipSources) {
        const headerValue = headers[header];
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
        isIPv6: clientIP ? net_1.default.isIPv6(clientIP) : false
    };
}
/**
 * Parse IPs from header value (handles comma-separated values)
 */
function parseIPsFromHeader(headerValue) {
    if (!headerValue)
        return [];
    return headerValue
        .split(',')
        .map(ip => cleanIPv6Mapping(ip.trim()))
        .filter(ip => net_1.default.isIP(ip));
}
/**
 * Remove IPv6-to-IPv4 mapping prefix
 */
function cleanIPv6Mapping(ip) {
    if (ip.startsWith('::ffff:')) {
        return ip.substring(7);
    }
    return ip;
}
/**
 * Check if an IP address is public (not private/local)
 */
function isPublicIP(ip) {
    if (!net_1.default.isIP(ip))
        return false;
    // IPv4 private ranges
    if (net_1.default.isIPv4(ip)) {
        const parts = ip.split('.').map(Number);
        // 10.0.0.0/8
        if (parts[0] === 10)
            return false;
        // 172.16.0.0/12
        if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31)
            return false;
        // 192.168.0.0/16
        if (parts[0] === 192 && parts[1] === 168)
            return false;
        // 127.0.0.0/8 (loopback)
        if (parts[0] === 127)
            return false;
        // 169.254.0.0/16 (link-local)
        if (parts[0] === 169 && parts[1] === 254)
            return false;
        // 0.0.0.0/8
        if (parts[0] === 0)
            return false;
        return true;
    }
    // IPv6 private ranges
    if (net_1.default.isIPv6(ip)) {
        const lowerIP = ip.toLowerCase();
        // Loopback
        if (lowerIP === '::1')
            return false;
        // Link-local (fe80::/10)
        if (lowerIP.startsWith('fe80:'))
            return false;
        // Unique local (fc00::/7)
        if (lowerIP.startsWith('fc') || lowerIP.startsWith('fd'))
            return false;
        // Multicast (ff00::/8)
        if (lowerIP.startsWith('ff'))
            return false;
        return true;
    }
    return false;
}
/**
 * Express middleware to attach client IP info to request
 */
function clientIPMiddleware(req, res, next) {
    const ipInfo = getClientPublicIP(req);
    // Extend Request interface
    req.clientIP = ipInfo.ip;
    req.clientIPInfo = ipInfo;
    next();
}
/**
 * Get only the public IP (simple version)
 */
function getPublicIPOnly(req) {
    const ipInfo = getClientPublicIP(req);
    return ipInfo.isPublic ? ipInfo.ip : null;
}
//# sourceMappingURL=ip.services.js.map