/**
 * Tanvion.net — Network Helper Functions
 */

export function calculateOpticalBudget(rxPower: number, txPower: number): number {
  return rxPower - txPower;
}

export function isRxPowerWithinRange(rxPower: number | undefined): boolean {
  if (rxPower === undefined) return false;
  return rxPower >= -28 && rxPower <= -8;
}

export function isTxPowerWithinRange(txPower: number | undefined): boolean {
  if (txPower === undefined) return false;
  return txPower >= 0 && txPower <= 5;
}

export function formatMacAddress(mac: string): string {
  return mac.replace(/[^a-fA-F0-9]/g, '').match(/.{1,2}/g)?.join(':') ?? mac;
}

export function normalizeIpAddress(ip: string): string {
  return ip.trim();
}

export function isPrivateIpAddress(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4) return false;
  return (
    (parts[0] === 10) ||
    (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
    (parts[0] === 192 && parts[1] === 168)
  );
}

export function convertMbpsToBps(mbps: number): number {
  return mbps * 1_000_000;
}

export function convertBpsToMbps(bps: number): number {
  return bps / 1_000_000;
}

export function calculateUtilizationPercentage(used: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((used / total) * 100);
}