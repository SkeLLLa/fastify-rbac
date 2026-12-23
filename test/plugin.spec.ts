import fastify from 'fastify';
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import fastifyRBAC, { RBAC } from '../src/index.js';

void describe('plugin', () => {
  void it('decorates the instance with rbac', async () => {
    const app = fastify();
    await app.register(fastifyRBAC);
    await app.ready();
    assert.ok(app.rbac instanceof RBAC);
    assert.strictEqual(app.rbac.can('user', 'post', 'read'), false);
    await app.close();
  });

  void it('passes options to fast-rbac', async () => {
    const app = fastify();
    await app.register(fastifyRBAC, {
      roles: {
        user: { can: ['post:read'] },
        admin: { can: ['post:*'], inherits: ['user'] },
      },
    });
    assert.strictEqual(app.rbac.can('user', 'post', 'read'), true);
    assert.strictEqual(app.rbac.can('user', 'post', 'write'), false);
    assert.strictEqual(app.rbac.can('admin', 'post', 'write'), true);
    await app.close();
  });

  void it('exposes rbac to routes in other encapsulation contexts', async () => {
    const app = fastify();
    await app.register(fastifyRBAC, {
      roles: { user: { can: ['post:read'] } },
    });
    await app.register(async (child) => {
      child.get('/posts', async (request, reply) => {
        const role = request.headers['x-role'];
        if (typeof role !== 'string' || !child.rbac.can(role, 'post', 'read')) {
          return reply.code(403).send();
        }
        return { ok: true };
      });
    });

    const allowed = await app.inject({
      method: 'GET',
      url: '/posts',
      headers: { 'x-role': 'user' },
    });
    assert.strictEqual(allowed.statusCode, 200);
    assert.deepStrictEqual(allowed.json(), { ok: true });

    const denied = await app.inject({
      method: 'GET',
      url: '/posts',
      headers: { 'x-role': 'guest' },
    });
    assert.strictEqual(denied.statusCode, 403);
    await app.close();
  });

  void it('refuses to register twice', async () => {
    const app = fastify();
    void app.register(fastifyRBAC);
    void app.register(fastifyRBAC);
    await assert.rejects(async () => {
      await app.ready();
    }, /rbac/);
  });
});
