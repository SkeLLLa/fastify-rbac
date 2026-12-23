import fastify from 'fastify';

import fastifyRBAC from '../src/index.js';

const app = fastify({ logger: true });

await app.register(fastifyRBAC, {
  roles: {
    user: { can: ['post:read'] },
    admin: { can: ['post:*'], inherits: ['user'] },
  },
});

app.delete<{ Params: { id: string } }>('/posts/:id', async (request, reply) => {
  const role = request.headers['x-role'];
  if (typeof role !== 'string' || !app.rbac.can(role, 'post', 'delete')) {
    return reply.code(403).send({ error: 'Forbidden' });
  }
  return { deleted: request.params.id };
});

await app.listen({ port: 3000 });
