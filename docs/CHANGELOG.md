## [2.0.0](https://github.com/SkeLLLa/fastify-rbac/compare/v1.0.4...v2.0.0) (2026-12-23)

### ⚠ BREAKING CHANGES

* requires fastify 5.x and Node.js >=22.19.0; fast-rbac is updated to 3.x. The package ships ESM and CommonJS builds through an exports map, so require('fastify-rbac') returns the module object (use .fastifyRBAC or .default). The FastifyRequest.session type augmentation is removed.

### 🧾 Other

* drop local registry tarball urls from lockfile ([ea9b9db](https://github.com/SkeLLLa/fastify-rbac/commit/ea9b9db3fc329d24e2ad6a9d08afb8e91ddfcae9))

### 🚀 Features

* support fastify 5 and fast-rbac 3, modernize tooling ([5b25996](https://github.com/SkeLLLa/fastify-rbac/commit/5b259963e04e3c090c24b876160842b5e5eb8b4f))

# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [1.0.4](https://gitlab.com/m03geek/fastify-rbac/compare/v1.0.3...v1.0.4) (2019-10-11)

### [1.0.3](https://gitlab.com/m03geek/fastify-rbac/compare/v1.0.2...v1.0.3) (2019-10-10)

### [1.0.2](https://gitlab.com/m03geek/fastify-rbac/compare/v1.0.1...v1.0.2) (2019-06-04)


### Bug Fixes

* **types:** fix plugin instance type ([42adef3](https://gitlab.com/m03geek/fastify-rbac/commit/42adef3))


### Tests

* add instance type test ([01a7932](https://gitlab.com/m03geek/fastify-rbac/commit/01a7932))



### [1.0.1](https://gitlab.com/m03geek/fastify-rbac/compare/v1.0.0...v1.0.1) (2019-06-03)


### Tests

* add tests ([33497c1](https://gitlab.com/m03geek/fastify-rbac/commit/33497c1))



## 1.0.0 (2019-06-03)


### Features

* initial commit ([e76fdbc](https://gitlab.com/m03geek/fastify-rbac/commit/e76fdbc))


### Tests

* add codecov ([9b641e0](https://gitlab.com/m03geek/fastify-rbac/commit/9b641e0))
* add tsconfig ([0d8415e](https://gitlab.com/m03geek/fastify-rbac/commit/0d8415e))
* remove codecov ([61fd214](https://gitlab.com/m03geek/fastify-rbac/commit/61fd214))
