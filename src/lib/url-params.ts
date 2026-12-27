export function isTrackingParameter(key: string): boolean {
    return key.startsWith('utm_') || ['gclid', 'fbclid', 'msclkid', 'srsltid', '_gl'].includes(key);
}
