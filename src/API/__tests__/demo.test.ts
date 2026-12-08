import { createServer, Server } from 'node:http';
import { afterAll, beforeAll, describe, expect, it } from '@jest/globals';
import { app } from '../app';

describe('GET /api/v1/demo', () => {
  let server: Server;
  let baseUrl: string;

  beforeAll(async () => {
    server = createServer(app);
    await new Promise<void>((resolve) => {
      server.listen(0, '127.0.0.1', resolve);
    });

    const address = server.address();
    if (address === null || typeof address === 'string') {
      throw new Error('Test server did not expose a TCP address.');
    }

    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
          return;
        }
        resolve();
      });
    });
  });

  it('returns the response defined by the demo OpenAPI contract', async () => {
    const response = await fetch(`${baseUrl}/api/v1/demo`);

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toMatch(/^application\/json\b/);
    await expect(response.json()).resolves.toEqual({
      status: 'demo',
      message: 'Demo response; replace with approved API behavior.'
    });
  });

  it('returns 404 for an undefined route', async () => {
    const response = await fetch(`${baseUrl}/api/v1/unknown`);

    expect(response.status).toBe(404);
  });
});
