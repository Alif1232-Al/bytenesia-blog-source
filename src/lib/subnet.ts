export type SubnetInfo = {
  cidr: string;
  ip: number;
  prefix: number;
  network: string;
  broadcast: string;
  netmask: string;
  wildcard: string;
  firstHost: string;
  lastHost: string;
  usableHosts: number;
  totalAddresses: number;
  binary: string;
  networkClass: string;
  isPrivate: boolean;
  scope: 'private' | 'public' | 'loopback' | 'link-local' | 'cgnat' | 'multicast' | 'reserved';
};

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const PRIVATE_BLOCKS: { cidr: string; scope: SubnetInfo['scope'] }[] = [
  { cidr: '10.0.0.0/8', scope: 'private' },
  { cidr: '172.16.0.0/12', scope: 'private' },
  { cidr: '192.168.0.0/16', scope: 'private' },
  { cidr: '100.64.0.0/10', scope: 'cgnat' },
  { cidr: '169.254.0.0/16', scope: 'link-local' },
  { cidr: '127.0.0.0/8', scope: 'loopback' },
  { cidr: '224.0.0.0/4', scope: 'multicast' },
  { cidr: '240.0.0.0/4', scope: 'reserved' },
];

export const ipToInt = (ip: string): number =>
  ip.split('.').reduce((acc, octet) => (acc << 8) + (Number(octet) & 255), 0) >>> 0;

export const intToIp = (n: number): string =>
  [24, 16, 8, 0].map((shift) => (n >>> shift) & 255).join('.');

export const toBinary = (n: number): string =>
  n.toString(2).padStart(32, '0').replace(/(.{8})(?=.)/g, '$1.');

export const maskFromPrefix = (prefix: number): number =>
  prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;

export const prefixFromMask = (mask: string): Result<number> => {
  const parts = mask.trim().split('.');
  if (parts.length !== 4) return { ok: false, error: 'MASK_FORMAT' };
  const bytes: number[] = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return { ok: false, error: 'MASK_OCTET' };
    const n = Number(part);
    if (n > 255) return { ok: false, error: 'MASK_RANGE' };
    bytes.push(n);
  }
  const bits = bytes.map((b) => b.toString(2).padStart(8, '0')).join('');
  if (!/^1*0*$/.test(bits)) return { ok: false, error: 'MASK_CONTIGUOUS' };
  return { ok: true, value: bits.indexOf('0') === -1 ? 32 : bits.indexOf('0') };
};

const scopeOf = (network: number, prefix: number): SubnetInfo['scope'] => {
  for (const block of PRIVATE_BLOCKS) {
    const [blockIp, blockPrefix] = block.cidr.split('/');
    const bp = Number(blockPrefix);
    if (bp > prefix) continue;
    const mask = maskFromPrefix(bp);
    const start = (ipToInt(blockIp) & mask) >>> 0;
    const end = (start | (~mask >>> 0)) >>> 0;
    if (network >= start && network <= end) return block.scope;
  }
  return 'public';
};

const classOf = (network: number): string => {
  const first = (network >>> 24) & 255;
  if (first <= 126) return `Kelas A (${first}.0.0.0)`;
  if (first === 127) return 'Loopback (127.0.0.0)';
  if (first <= 191) return `Kelas B (128.0.0.0 sampai 191.255.255.255)`;
  if (first <= 223) return `Kelas C (192.0.0.0 sampai 223.255.255.255)`;
  if (first <= 239) return `Kelas D (multicast)`;
  return 'Kelas E (reserved)';
};

function computeInfo(cidr: string): SubnetInfo {
  const [ipPart, prefixPart] = cidr.split('/');
  const prefix = Number(prefixPart);
  const ip = ipToInt(ipPart);
  const mask = maskFromPrefix(prefix);
  const network = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const total = Math.pow(2, 32 - prefix);
  const isEdge = prefix >= 31;

  return {
    cidr: `${intToIp(network)}/${prefix}`,
    ip,
    prefix,
    network: intToIp(network),
    broadcast: intToIp(broadcast),
    netmask: intToIp(mask),
    wildcard: intToIp(~mask >>> 0),
    firstHost: isEdge ? intToIp(network) : intToIp(network + 1),
    lastHost: isEdge ? intToIp(broadcast) : intToIp(broadcast - 1),
    usableHosts: isEdge ? total : total - 2,
    totalAddresses: total,
    binary: toBinary(network),
    networkClass: classOf(network),
    isPrivate: scopeOf(network, prefix) === 'private',
    scope: scopeOf(network, prefix),
  };
}

const isValidIp = (ip: string): boolean => {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) <= 255);
};

export const analyze = (input: string): Result<SubnetInfo> => {
  const raw = input.trim();
  if (!raw) return { ok: false, error: 'EMPTY' };

  let ipPart = raw;
  let prefixPart: string | undefined;

  if (raw.includes('/')) {
    const parts = raw.split('/');
    if (parts.length !== 2) return { ok: false, error: 'CIDR_FORMAT' };
    [ipPart, prefixPart] = parts;
    if (!isValidIp(ipPart)) return { ok: false, error: 'IP_FORMAT' };
  } else {
    if (!isValidIp(raw)) return { ok: false, error: 'IP_FORMAT' };
    return { ok: false, error: 'PREFIX_MISSING' };
  }

  if (!/^\d{1,2}$/.test(prefixPart)) return { ok: false, error: 'PREFIX_FORMAT' };

  const prefix = Number(prefixPart);
  if (prefix < 0 || prefix > 32) return { ok: false, error: 'PREFIX_RANGE' };

  return { ok: true, value: computeInfo(`${ipPart}/${prefix}`) };
};

/** Bagi satu jaringan menjadi N subnet sama besar (FLSM). */
export const split = (input: string, count: number): Result<SubnetInfo[]> => {
  const base = analyze(input);
  if (!base.ok) return base;
  if (!Number.isFinite(count) || count < 2) return { ok: false, error: 'COUNT_MIN' };
  if (count > 1024) return { ok: false, error: 'COUNT_MAX' };

  const borrow = Math.ceil(Math.log2(count));
  const newPrefix = base.value.prefix + borrow;
  if (newPrefix > 32) return { ok: false, error: 'NOT_ENOUGH_BITS' };

  const blockSize = Math.pow(2, 32 - newPrefix);
  const total = Math.pow(2, borrow);
  const startNetwork = ipToInt(base.value.network);

  const out: SubnetInfo[] = [];
  for (let i = 0; i < total; i += 1) {
    const start = (startNetwork + i * blockSize) >>> 0;
    out.push(computeInfo(`${intToIp(start)}/${newPrefix}`));
  }
  return { ok: true, value: out };
};

export const toDecimal = (input: string): Result<number> => {
  if (!isValidIp(input.trim())) return { ok: false, error: 'IP_FORMAT' };
  return { ok: true, value: ipToInt(input.trim()) };
};

export const fromDecimal = (input: string): Result<string> => {
  const raw = input.trim();
  if (!/^\d{1,10}$/.test(raw)) return { ok: false, error: 'DECIMAL_FORMAT' };
  const n = Number(raw);
  if (n > 4294967295) return { ok: false, error: 'DECIMAL_RANGE' };
  return { ok: true, value: intToIp(n) };
};
