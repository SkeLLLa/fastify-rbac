import fastify, { type FastifyPluginAsync } from 'fastify';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import pkg from '../package.json' with { type: 'json' };

// Loads the built package by name through its `exports` map. Skipped until
// `pnpm build:lib` has produced dist/. The name comes from package.json so
// type-aware lint does not need dist/ to resolve it.
const name: string = pkg.name;
const built =
  existsSync(join(import.meta.dirname, '../dist/index.js')) &&
  existsSync(join(import.meta.dirname, '../dist/index.cjs'));

interface PackageModule {
  fastifyRBAC: FastifyPluginAsync;
  RBAC: new () => { can(role: string, resource: string): boolean };
  default: FastifyPluginAsync;
}

async function assertRegisters(mod: PackageModule): Promise<void> {
  const app = fastify();
  await app.register(mod.default);
  assert.ok(app.rbac instanceof mod.RBAC);
  await app.close();
}

void describe('published package', { skip: !built && 'dist not built' }, () => {
  void it('import resolves the ES module build', async () => {
    const esm = (await import(name)) as PackageModule;
    assert.strictEqual(typeof esm.RBAC, 'function');
    assert.strictEqual(esm.default, esm.fastifyRBAC);
    await assertRegisters(esm);
  });

  void it('require resolves the CommonJS build', async () => {
    const require = createRequire(import.meta.url);
    assert.match(require.resolve(name), /dist[\\/]index\.cjs$/);
    const cjs = require(name) as PackageModule;
    assert.strictEqual(typeof cjs.RBAC, 'function');
    assert.strictEqual(cjs.default, cjs.fastifyRBAC);
    await assertRegisters(cjs);
  });

  void it('fastify registers the CommonJS module object', async () => {
    const require = createRequire(import.meta.url);
    const app = fastify();
    await app.register(require(name) as FastifyPluginAsync);
    assert.strictEqual(typeof app.rbac.can, 'function');
    await app.close();
  });
});
