import crypto from 'crypto';

const SCRYPT_N = 32768; // 2^15
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const KEY_LENGTH = 64;
const SALT_LENGTH = 16;
const MAX_MEM = 64 * 1024 * 1024; // 64 MiB (required for N=2^15, r=8)

function hashPassword(plain: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(SALT_LENGTH);
    crypto.scrypt(
      plain,
      salt,
      KEY_LENGTH,
      { N: SCRYPT_N, r: SCRYPT_R, p: SCRYPT_P, maxmem: MAX_MEM },
      (err, derivedKey) => {
        if (err) return reject(err);
        resolve(
          `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString('hex')}$${derivedKey.toString('hex')}`
        );
      }
    );
  });
}

function promptHidden(label: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    const stdout = process.stdout;

    if (!stdin.isTTY) {
      return reject(
        new Error('This script requires an interactive TTY terminal so your password stays hidden.')
      );
    }

    stdout.write(label);
    const wasRaw = stdin.isRaw;
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');

    let value = '';

    const cleanup = () => {
      stdin.removeListener('data', onData);
      stdin.setRawMode(Boolean(wasRaw));
      stdin.pause();
    };

    const onData = (chunk: string) => {
      for (const ch of chunk) {
        if (ch === '\r' || ch === '\n' || ch === '\u0004') {
          cleanup();
          stdout.write('\n');
          resolve(value);
          return;
        }
        if (ch === '\u0003') {
          cleanup();
          stdout.write('\nCancelled.\n');
          process.exit(130);
        }
        if (ch === '\u007f' || ch === '\b') {
          if (value.length > 0) {
            value = value.slice(0, -1);
          }
          continue;
        }
        value += ch;
      }
    };

    stdin.on('data', onData);
  });
}

async function main() {
  const first = await promptHidden('Enter password to hash (input hidden): ');
  if (!first) {
    console.error('Error: Password cannot be empty.');
    process.exit(1);
  }

  const confirm = await promptHidden('Confirm password (input hidden): ');
  if (first !== confirm) {
    console.error('Error: Passwords do not match.');
    process.exit(1);
  }

  const encoded = await hashPassword(first);
  console.log('\nGenerated scrypt hash (unique 16-byte salt, N=2^15):');
  console.log(encoded);
  console.log('\nCopy only this hash into server/adminAccounts.ts. The plaintext password was never logged or saved.');
}

main().catch((err) => {
  console.error('Failed to hash password:', err?.message || err);
  process.exit(1);
});
