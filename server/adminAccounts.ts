/**
 * Server-only admin accounts registry.
 * MUST ONLY be imported by server.ts — never by anything under src/.
 *
 * Password hash format: scrypt$N$r$p$<saltHex>$<derivedKeyHex>
 * Generated with: npx tsx scripts/hash-password.ts (unique 16-byte salt, N=2^15).
 */

export type AdminRole = 'main_admin' | 'bellevue_admin' | 'weddings_admin';

export interface AdminAccountRecord {
  username: string;
  role: AdminRole;
  passwordHash: string;
}

export const ADMIN_ACCOUNTS: AdminAccountRecord[] = [
  {
    username: 'adminlokka',
    role: 'main_admin',
    passwordHash:
      process.env.MAIN_ADMIN_PASSWORD_HASH ||
      'scrypt$32768$8$1$b50c51962f5f893d6d0bd297ed011a95$cd2d1f588de46d40b63cf4efbd46d81717b27f2c35b17f376ead17daec1db9a264b3841dedd90663193f0cf7952052feeefc588efbfb0d50aace8feda64f8e98',
  },
  {
    username: 'bellevueambewela',
    role: 'bellevue_admin',
    passwordHash: 'scrypt$32768$8$1$90d17e83b75f45e31d212aafbcb1b678$4c3a6a5aaceba1f9e62bb4e35d7e9fe36e39892708c7d94a27979faa8b0012a59f22eee2d48760f7b6217397390f00cdbed2ce462f859d8195fc4708bf42d93c',
  },
  {
    username: 'wedadmin',
    role: 'weddings_admin',
    passwordHash: 'scrypt$32768$8$1$f960e0db1506bd77d245b6ff2d461ab9$febfd9b9e0ef46491e19b63f833bc02bdd442b34cd1e49a9176f37f10cb00d0568b99d0177012db88e4e5ce5a66943ade376efb65732366a051227059fa52294',
  },
];
