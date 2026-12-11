import 'dotenv/config';
import mysql from 'mysql2/promise';
import crypto from 'node:crypto';

const pool = mysql.createPool({ host: process.env.DB_HOST, port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME, ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false' } : undefined, waitForConnections: true, connectionLimit: 4 });
const hashPassword = (password) => { const salt = crypto.randomBytes(16).toString('hex'); return `${salt}:${crypto.scryptSync(password, salt, 64).toString('hex')}`; };
try {
  const upsertParty = async (name, type) => { const [existing] = await pool.query('SELECT id FROM parties WHERE name = ? LIMIT 1', [name]); if (existing[0]) return existing[0].id; const [result] = await pool.query('INSERT INTO parties (name, type) VALUES (?, ?)', [name, type]); return result.insertId; };
  const supplierPartyId = await upsertParty('Kumar Traders', 'Supplier');
  const buyerPartyId = await upsertParty('Erode Metal Works', 'Buyer');
  const accounts = [
    ['Selvam Kumar', 'admin@mhnmart.demo', 'admin123', 'admin', null],
    ['Meena Staff', 'staff@mhnmart.demo', 'staff123', 'staff', null],
    ['Ravi Driver', 'driver@mhnmart.demo', 'driver123', 'driver', null],
    ['Kumar Traders', 'supplier@mhnmart.demo', 'supplier123', 'supplier', supplierPartyId],
    ['Erode Metal Works', 'buyer@mhnmart.demo', 'buyer123', 'buyer', buyerPartyId]
  ];
  for (const [name, email, password, role, partyId] of accounts) await pool.query('INSERT INTO users (name, email, password_hash, role, party_id) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE name = VALUES(name), password_hash = VALUES(password_hash), role = VALUES(role), party_id = VALUES(party_id), active = TRUE', [name, email, hashPassword(password), role, partyId]);
  console.log('MHN MART seed complete.');
} finally {
  await pool.end();
}
