import {
  analyze,
  split,
  prefixFromMask,
  maskFromPrefix,
  toDecimal,
  fromDecimal,
  intToIp,
  ipToInt,
} from '../src/lib/subnet';

let pass = 0;
let fail = 0;

function check(name: string, actual: unknown, expected: unknown) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) {
    pass += 1;
  } else {
    fail += 1;
    console.log(`FAIL ${name}\n  expected ${e}\n  actual   ${a}`);
  }
}

function ok(name: string, input: string) {
  const r = analyze(input);
  if (!r.ok) {
    fail += 1;
    console.log(`FAIL ${name} -> error ${r.error}`);
    return null;
  }
  return r.value;
}

// --- Known-good reference values ---
const a24 = ok('192.168.1.0/24', '192.168.1.0/24')!;
check('24 network', a24.network, '192.168.1.0');
check('24 broadcast', a24.broadcast, '192.168.1.255');
check('24 netmask', a24.netmask, '255.255.255.0');
check('24 wildcard', a24.wildcard, '0.0.0.255');
check('24 first', a24.firstHost, '192.168.1.1');
check('24 last', a24.lastHost, '192.168.1.254');
check('24 usable', a24.usableHosts, 254);
check('24 total', a24.totalAddresses, 256);
check('24 private', a24.isPrivate, true);
check('24 scope', a24.scope, 'private');

// host bits get zeroed even when a host IP is typed in
const dirty = ok('10.0.0.77/22', '10.0.0.77/22')!;
check('22 masks host bits', dirty.network, '10.0.0.0');
check('22 broadcast', dirty.broadcast, '10.0.3.255');
check('22 usable', dirty.usableHosts, 1022);
check('22 netmask', dirty.netmask, '255.255.252.0');
check('22 private', dirty.isPrivate, true);

// dotted-decimal input form
const dotted = ok('172.16.5.9/20', '172.16.5.9/20')!;
check('20 network', dotted.network, '172.16.0.0');
check('20 broadcast', dotted.broadcast, '172.16.15.255');
check('20 usable', dotted.usableHosts, 4094);

// /30 leaves 2 usable
const a30 = ok('any/30', '203.0.113.0/30')!;
check('30 usable', a30.usableHosts, 2);
check('30 first', a30.firstHost, '203.0.113.1');
check('30 last', a30.lastHost, '203.0.113.2');
check('30 public', a30.scope, 'public');

// edge cases: /31 and /32 must not produce negative hosts
const a31 = ok('31', '10.0.0.0/31')!;
check('31 usable', a31.usableHosts, 2);
check('31 first', a31.firstHost, '10.0.0.0');
check('31 last', a31.lastHost, '10.0.0.1');

const a32 = ok('32', '10.1.2.3/32')!;
check('32 usable', a32.usableHosts, 1);
check('32 first', a32.firstHost, '10.1.2.3');
check('32 broadcast', a32.broadcast, '10.1.2.3');

const a0 = ok('0', '0.0.0.0/0')!;
check('0 total', a0.totalAddresses, 4294967296);
check('0 netmask', a0.netmask, '0.0.0.0');

// non-contiguous mask must be rejected
check('mask 255.0.255.0 rejected', prefixFromMask('255.0.255.0').ok, false);
check('mask 255.255.255.0', prefixFromMask('255.255.255.0'), { ok: true, value: 24 });
check('mask 255.255.0.0', prefixFromMask('255.255.0.0'), { ok: true, value: 16 });
check('mask 255.255.255.255', prefixFromMask('255.255.255.255'), { ok: true, value: 32 });
check('mask 0.0.0.0', prefixFromMask('0.0.0.0'), { ok: true, value: 0 });
check('mask 255.0.0.0', prefixFromMask('255.0.0.0'), { ok: true, value: 8 });
check('prefix 0 mask', intToIp(maskFromPrefix(0)), '0.0.0.0');
check('prefix 24 mask', intToIp(maskFromPrefix(24)), '255.255.255.0');
check('prefix 32 mask', intToIp(maskFromPrefix(32)), '255.255.255.255');
check('prefix 20 mask', intToIp(maskFromPrefix(20)), '255.255.240.0');

// invalid input handling
check('empty', analyze(''), { ok: false, error: 'EMPTY' });
check('bad octet', analyze('999.1.1.1/24'), { ok: false, error: 'IP_FORMAT' });
check('too few octets', analyze('192.168.1/24'), { ok: false, error: 'IP_FORMAT' });
check('prefix 33', analyze('192.168.1.0/33'), { ok: false, error: 'PREFIX_RANGE' });
check('prefix -1', analyze('192.168.1.0/-1'), { ok: false, error: 'PREFIX_FORMAT' });
check('no prefix', analyze('192.168.1.0'), { ok: false, error: 'PREFIX_MISSING' });
check('garbage', analyze('bukan-ip'), { ok: false, error: 'IP_FORMAT' });

// FLSM split: 192.168.1.0/24 into 4 -> four /26
const s4 = split('192.168.1.0/24', 4);
if (s4.ok) {
  check('split4 length', s4.value.length, 4);
  check('split4 prefixes', s4.value.map((x) => x.prefix), [26, 26, 26, 26]);
  check('split4 networks', s4.value.map((x) => x.network), [
    '192.168.1.0',
    '192.168.1.64',
    '192.168.1.128',
    '192.168.1.192',
  ]);
  check('split4 usable', s4.value[0].usableHosts, 62);
  check('split4 last broadcast', s4.value[3].broadcast, '192.168.1.255');
} else {
  fail += 1;
  console.log('FAIL split4 -> error', s4.error);
}

// non power of two rounds up to next power of two
const s3 = split('10.0.0.0/22', 3);
if (s3.ok) {
  check('split3 rounds to 4', s3.value.length, 4);
  check('split3 prefix', s3.value[0].prefix, 24);
} else {
  fail += 1;
  console.log('FAIL split3 -> error', s3.error);
}

// running out of bits must fail loudly, not produce garbage
const exhausted = split('10.0.0.0/30', 8);
check('split exhausted rejected', exhausted.ok, false);
check('split count 1 rejected', split('10.0.0.0/24', 1).ok, false);

// subnet list must tile the parent exactly, no gaps or overlaps
const s8 = split('192.168.0.0/21', 8);
if (s8.ok) {
  const expectedTotal = Math.pow(2, 32 - 21);
  const sum = s8.value.reduce((acc, x) => acc + x.totalAddresses, 0);
  check('split8 tiles parent', sum, expectedTotal);
  check('split8 contiguous', s8.value.every((x, i, arr) => i === 0 || intToIp(ipToInt(arr[i - 1].network) + arr[i - 1].totalAddresses) === x.network), true);
} else {
  fail += 1;
  console.log('FAIL split8 -> error', s8.error);
}

// decimal conversions
check('ip to decimal', toDecimal('192.168.1.1'), { ok: true, value: 3232235777 });
check('decimal to ip', fromDecimal('3232235777'), { ok: true, value: '192.168.1.1' });
check('decimal too big', fromDecimal('9999999999').ok, false);
check('roundtrip max', fromDecimal('4294967295'), { ok: true, value: '255.255.255.255' });
check('roundtrip zero', fromDecimal('0'), { ok: true, value: '0.0.0.0' });

// scope detection
check('cgnat', ok('cgnat', '100.64.0.0/10')!.scope, 'cgnat');
check('link-local', ok('ll', '169.254.10.0/24')!.scope, 'link-local');
check('multicast', ok('mcast', '224.0.0.0/4')!.scope, 'multicast');
check('public 8.8.8.8', ok('dns', '8.8.8.8/24')!.scope, 'public');
check('172.15 not private', ok('edge-low', '172.15.0.0/16')!.scope, 'public');
check('172.16 is private', ok('edge-in', '172.16.0.0/16')!.scope, 'private');
check('172.32 not private', ok('edge-high', '172.32.0.0/16')!.scope, 'public');

console.log(`\n${pass} lulus, ${fail} gagal`);
if (fail > 0) process.exit(1);
