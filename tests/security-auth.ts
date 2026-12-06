import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { app } from '../src/server/app';

const server = app.listen(0, '127.0.0.1');
await new Promise<void>(resolve => server.once('listening', resolve));
const address = server.address() as { port: number };
const login = async (body: unknown) => {
  const response = await fetch(`http://127.0.0.1:${address.port}/api/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  return { status: response.status, body: await response.json() };
};
try {
  delete process.env.ADMIN_EMAIL;
  delete process.env.ADMIN_PASSWORD;
  const password = randomBytes(32).toString('hex');
  assert.equal((await login({ email: 'admin@example.invalid', password, role: 'Admin' })).status, 401);
  process.env.ADMIN_EMAIL = 'admin@example.invalid';
  process.env.ADMIN_PASSWORD = password;
  assert.equal((await login({ email: process.env.ADMIN_EMAIL, password: randomBytes(32).toString('hex'), role: 'Admin' })).status, 401);
  const result = await login({ email: process.env.ADMIN_EMAIL, password, role: 'Admin' });
  assert.equal(result.status, 200);
  assert.equal(result.body.user.role, 'Admin');
  assert.equal(JSON.stringify(result.body).includes(password), false);
  assert.equal((await login({ email: {}, password, role: 'Admin' })).status, 400);
  assert.equal((await login({ email: process.env.ADMIN_EMAIL, password, role: 'Unexpected' })).status, 400);
  delete process.env.ADMIN_PASSWORD;
  assert.equal((await login({ email: process.env.ADMIN_EMAIL, password, role: 'Admin' })).status, 401);
  console.log('Security authentication checks passed.');
} finally {
  server.close();
}
