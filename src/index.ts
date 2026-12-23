import { RBAC } from 'fast-rbac';
import type { FastifyPluginAsync } from 'fastify';
import fp from 'fastify-plugin';

declare module 'fastify' {
  interface FastifyInstance {
    /**
     * RBAC instance created from the plugin options.
     */
    rbac: RBAC;
  }
}

/**
 * Plugin options: passed to the `fast-rbac` constructor as is.
 * @public
 */
export type FastifyRBACOptions = RBAC.Options;

const plugin: FastifyPluginAsync<FastifyRBACOptions> = async (
  fastify,
  options,
) => {
  fastify.decorate('rbac', new RBAC(options));
};

/**
 * Fastify plugin that decorates the instance with `rbac`, an RBAC instance
 * built from the plugin options.
 * @public
 */
export const fastifyRBAC: FastifyPluginAsync<FastifyRBACOptions> = fp(plugin, {
  fastify: '5.x',
  name: 'fastify-rbac',
});

export { RBAC };

export default fastifyRBAC;
