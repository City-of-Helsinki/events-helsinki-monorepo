import { afterEach, describe, expect, it, vi } from 'vitest';

const { startServer } = vi.hoisted(() => ({ startServer: vi.fn() }));

vi.mock('@events-helsinki/graphql-proxy-server', () => ({
  startServer,
  ignorableGraphqlErrorCodes: [],
}));
vi.mock('dotenv', () => ({ config: vi.fn() }));
vi.mock('../schema/index.js', () => ({ default: {} }));
vi.mock('../context/EventContext.js', () => ({ default: vi.fn() }));

const loadServerConfig = async () => {
  vi.resetModules();
  await import('../index');
  await vi.waitFor(() => expect(startServer).toHaveBeenCalled());
  return startServer.mock.calls[0][0].config;
};

describe('events-graphql-proxy server config', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it.each([
    ['', true],
    ['true', true],
    ['1', true],
    ['false', false],
    ['0', false],
    ['not-json', false],
  ])(
    'GRAPHQL_PROXY_DISABLE_WINSTON_LOGGING="%s" gives disableWinstonLogging=%s',
    async (value, expected) => {
      vi.stubEnv('GRAPHQL_PROXY_SENTRY_ENVIRONMENT', 'test');
      vi.stubEnv('GRAPHQL_PROXY_DISABLE_WINSTON_LOGGING', value);

      const config = await loadServerConfig();

      expect(config.disableWinstonLogging).toBe(expected);
    }
  );
});
