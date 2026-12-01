import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import { playlistRoutes } from './infrastructure/http/playlist.route.js';
import multipart from '@fastify/multipart';
import { authRoutes } from './infrastructure/http/auth.route.js';
import cookie from '@fastify/cookie';
import { wallRoutes } from './infrastructure/http/wall.route.js';

export function buildApp(): FastifyInstance {
  const app = Fastify({
    logger: true,
  });

   app.setErrorHandler((error: any, request, reply) => {
    app.log.error('🔥 ГЛОБАЛЬНАЯ ОШИБКА API:', error);
    reply.status(500).send({ error: 'Внутренняя ошибка сервера' });
  });

  app.register(cookie);
  
  app.register(cors, {
    origin: ['http://localhost:3000', 
      'https://profitekran.online',
      'https://designation-forbes-webcams-accepting.trycloudflare.com',
      'https://explanation-outputs-pierce-another.trycloudflare.com'],
    credentials: true,
    methods: ['GET', 'HEAD', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });
  
  app.register(multipart, {
    limits: {
      fileSize: 100 * 1024 * 1024,
    },
  });  

  app.register(authRoutes); 
  app.register(playlistRoutes);
  app.register(wallRoutes); // <-- ПЕРЕНЕСЛИ СЮДА

  // Временный дебаг-роут
  app.get('/debug-routes', async () => {
    return app.printRoutes();
  });
  
  return app; // <-- return ДОЛЖЕН БЫТЬ В САМОМ КОНЦЕ
}