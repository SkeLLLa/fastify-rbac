# fastify-rbac

<div align="center">
  <img src="https://raw.githubusercontent.com/SkeLLLa/fast-rbac/master/rbac.logo.svg" width="300" height="auto"/>

[![NPM Version](https://img.shields.io/npm/v/fastify-rbac.svg)](https://www.npmjs.com/package/fastify-rbac)
[![Downloads Count](https://img.shields.io/npm/dm/fastify-rbac.svg)](https://www.npmjs.com/package/fastify-rbac)
[![Build Status](https://github.com/SkeLLLa/fastify-rbac/workflows/release/badge.svg)](https://github.com/SkeLLLa/fastify-rbac/actions)
[![License](https://img.shields.io/npm/l/fastify-rbac.svg)](https://github.com/SkeLLLa/fastify-rbac/blob/master/LICENSE)
[![Codecov](https://img.shields.io/codecov/c/gh/SkeLLLa/fastify-rbac.svg)](https://codecov.io/gh/SkeLLLa/fastify-rbac)
[![Socket Badge](https://socket.dev/api/badge/npm/package/fastify-rbac)](https://socket.dev/npm/package/fastify-rbac)

</div>

RBAC (Role-based access control) plugin for Fastify.

This plugin uses [fast-rbac](https://github.com/SkeLLLa/fast-rbac) under the hood.

## ToC

- [fastify-rbac](#fastify-rbac)
  - [ToC](#toc)
  - [Fastify support](#fastify-support)
  - [Installation](#installation)
  - [Features and requirements](#features-and-requirements)
  - [Usage](#usage)
    - [Plugin options](#plugin-options)
  - [Migrating from 1.x to 2.x](#migrating-from-1x-to-2x)
  - [Docs](#docs)
  - [Development](#development)
  - [Changelog](#changelog)
  - [Security](#security)
  - [See also](#see-also)
  - [Support Ukraine](#support-ukraine)
  - [License](#license)

## Fastify support

| fastify-rbac | fastify | fast-rbac | Node.js     |
| ------------ | ------- | --------- | ----------- |
| `2.x`        | `5.x`   | `3.x`     | `>=22.19.0` |
| `1.x`        | `>=1`   | `1.x`     | `>=8.9.0`   |

<sub>[Back to top](#toc)</sub>

## Installation

```sh
npm i fastify-rbac --save
pnpm i fastify-rbac --save
```

<sub>[Back to top](#toc)</sub>

## Features and requirements

- Wildcard rules support
- Inheritance support
- Typescript support
- ES module and CommonJS builds, each with type definitions

---

- Requires fastify `5.x`.
- Node.js `>=22.19.0`.

<sub>[Back to top](#toc)</sub>

## Usage

Register it like a regular fastify plugin and pass [fast-rbac](https://github.com/SkeLLLa/fast-rbac) options to it.

```ts
import fastify from 'fastify';
import fastifyRBAC from 'fastify-rbac';

const app = fastify();

await app.register(fastifyRBAC, {
  roles: {
    user: { can: ['post:read'] },
    admin: { can: ['post:*'], inherits: ['user'] },
  },
});

app.delete('/posts/:id', async (request, reply) => {
  const role = request.headers['x-role'];
  if (typeof role !== 'string' || !app.rbac.can(role, 'post', 'delete')) {
    return reply.code(403).send({ error: 'Forbidden' });
  }
  return { deleted: true };
});
```

CommonJS works too:

```js
const fastify = require('fastify');
const { fastifyRBAC } = require('fastify-rbac');

const app = fastify();
app.register(fastifyRBAC, {/* rbac options */});
```

The plugin is wrapped with [fastify-plugin](https://github.com/fastify/fastify-plugin), so `fastify.rbac` is available in every encapsulation context. Use it to check, add or remove roles and permissions.
The `RBAC` class is re-exported from `fastify-rbac` for convenience.

<sub>[Back to top](#toc)</sub>

### Plugin options

Options are passed to the `RBAC` constructor as is. See [RBAC Options](https://github.com/SkeLLLa/fast-rbac/blob/master/docs/api/fast-rbac.rbac.options.md).

<sub>[Back to top](#toc)</sub>

## Migrating from 1.x to 2.x

- Fastify `5.x` and Node.js `>=22.19.0` are required.
- `fast-rbac` is updated to `3.x`, see its [migration guide](https://github.com/SkeLLLa/fast-rbac#migrating-from-2x-to-3x).
- The package ships ES module and CommonJS builds selected through the `exports` map; deep imports are gone.
- `require('fastify-rbac')` returns the module object instead of the plugin itself. `app.register(require('fastify-rbac'))` keeps working; otherwise use `require('fastify-rbac').fastifyRBAC` (or `.default`).
- The `FastifyRequest.session` type augmentation is removed; use the types of your session plugin (e.g. `@fastify/session`).

<sub>[Back to top](#toc)</sub>

## Docs

See [API docs](docs/api/index.md).

Also refer to [fast-rbac docs](https://github.com/SkeLLLa/fast-rbac/blob/master/docs/api/index.md).

<sub>[Back to top](#toc)</sub>

## Development

Tool versions (Node.js, pnpm, workflow linters) are pinned in `.mise.toml`:

```sh
mise install
pnpm install
pnpm build      # bundle with tsdown and generate API docs
pnpm lint       # oxlint, oxfmt --check and pnpm audit
pnpm test:unit  # node:test with coverage
```

See [CONTRIBUTING](CONTRIBUTING.md).

<sub>[Back to top](#toc)</sub>

## Changelog

See [changelog](docs/CHANGELOG.md).

<sub>[Back to top](#toc)</sub>

## Security

To report a vulnerability, see [SECURITY.md](SECURITY.md).

<sub>[Back to top](#toc)</sub>

## See also

- [fast-rbac](https://www.npmjs.com/package/fast-rbac)
- [fastify-acl-auth](https://www.npmjs.com/package/fastify-acl-auth)

<sub>[Back to top](#toc)</sub>

## Support Ukraine

If `fastify-rbac` is useful to you and you want to say thanks, please consider supporting Ukrainian defenders instead of sending money to the author.

[![Come Back Alive](resources/badges/donate-come-back-alive.svg)](https://savelife.in.ua/en/donate-en/)
[![Sternenko Fund](resources/badges/donate-sternenko-fund.svg)](https://www.sternenkofund.org/en/donate)
[![Prytula Foundation](resources/badges/donate-prytula-foundation.svg)](https://prytulafoundation.org/en/donation)

## License

Licensed under [MIT](./LICENSE).

<sub>[Back to top](#toc)</sub>
