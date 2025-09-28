import { Type, type FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';

const rootRoutes: FastifyPluginAsyncTypebox = async (fastify) => {
  fastify.get('/', {
    schema: {
      tags: ["root"],
      summary: "Devuelve el estado del servidor",
      description: "Si el servidor está funcionando, devuelve ping: 'ok'",
      response: {
        200: Type.Object({
          ping: Type.String()
        })
      }
    },
  }, async (req, res) => {
    return { ping: 'ok' };
  });
}

export default rootRoutes;