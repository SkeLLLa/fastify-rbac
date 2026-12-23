import { RBAC as UpstreamRBAC } from 'fast-rbac';
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import pkg from '../package.json' with { type: 'json' };
import plugin, { fastifyRBAC, RBAC } from '../src/index.js';

void describe(pkg.name, () => {
  void it('plugin exported', () => {
    assert.strictEqual(typeof plugin, 'function');
  });

  void it('named export is the default export', () => {
    assert.strictEqual(fastifyRBAC, plugin);
  });

  void it('re-exports fast-rbac', () => {
    assert.strictEqual(RBAC, UpstreamRBAC);
  });
});
