/**
 * Tanvion.net — Network Constants & Protocol Defaults
 */

export const MIKROTIK_API_PORT = 8728;
export const MIKROTIK_API_SSL_PORT = 8729;
export const SNMP_DEFAULT_PORT = 161;
export const SNMP_DEFAULT_COMMUNITY = 'public';
export const SSH_DEFAULT_PORT = 22;
export const TELNET_DEFAULT_PORT = 23;

export const OLT_DEFAULT_PON_PORTS = 16;
export const OLT_MAX_ONU_PER_PON = 128;

export const ONU_DEFAULT_RX_POWER_RANGE = { min: -28, max: -8 }; // dBm
export const ONU_DEFAULT_TX_POWER_RANGE = { min: 0, max: 5 }; // dBm

export const PPPOE_DEFAULT_IDLE_TIMEOUT = 300; // seconds
export const PPPOE_DEFAULT_SESSION_TIMEOUT = 86400; // seconds

export const QUEUE_DEFAULT_PRIORITY = 7; // 1-8, lower is higher priority

export const TRAFFIC_STATS_RETENTION_DAYS = 90;