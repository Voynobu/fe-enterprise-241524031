#!/usr/bin/env node
// Untuk pengajar: catat sidik jari (SHA-256) semua file test latihan, kecuali latihan 11.
// Jalankan ulang setiap kali kamu sengaja mengubah test: npm run kunci-test
import fs from 'node:fs';
import { LOCK_FILE, hashTests } from './_util.mjs';

const lock = hashTests('latihan');
fs.writeFileSync(LOCK_FILE, JSON.stringify(lock, null, 2) + '\n');
console.log(`${Object.keys(lock).length} file test dikunci di scripts/test-lock.json`);
