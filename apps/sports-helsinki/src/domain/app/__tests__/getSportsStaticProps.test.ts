import type { GetStaticPropsContext } from 'next';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getGlobalCMSData: vi.fn(),
  initializeSportsApolloClient: vi.fn(),
}));

vi.mock('@events-helsinki/components', () => ({
  HARDCODED_LANGUAGES: ['fi', 'en', 'sv'],
  getGlobalCMSData: mocks.getGlobalCMSData,
  getLanguageOrDefault: (locale?: string) => locale ?? 'fi',
}));

vi.mock('../../clients/sportsApolloClient', () => ({
  default: mocks.initializeSportsApolloClient,
}));

vi.mock('../AppConfig', () => ({
  default: { defaultRevalidate: false },
}));

vi.mock('../../../logger', () => ({
  staticGenerationLogger: {
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

import getSportsStaticProps from '../getSportsStaticProps';

const unavailableCmsError = () => new Error('HTTP fetch failed from cms');

const buildContext: GetStaticPropsContext = {
  locale: 'fi',
  revalidateReason: 'build',
};

describe('getSportsStaticProps CMS outage behavior', () => {
  beforeEach(() => {
    mocks.getGlobalCMSData.mockReset();
    mocks.initializeSportsApolloClient.mockReturnValue({
      cache: { extract: () => ({ cached: true }) },
    });
  });

  it('continues build when global menus are unavailable', async () => {
    mocks.getGlobalCMSData.mockRejectedValue(unavailableCmsError());

    const result = await getSportsStaticProps(buildContext, async () => ({
      props: { pageContent: 'available' },
    }));

    expect(result).toMatchObject({
      revalidate: 60,
      props: {
        initialApolloState: { cached: true },
        locale: 'fi',
        languages: ['fi', 'en', 'sv'],
        pageContent: 'available',
      },
    });
    expect(result).not.toHaveProperty('props.headerMenu');
  });

  it('marks the page not found and retries it later when its CMS data is unavailable too', async () => {
    mocks.getGlobalCMSData.mockRejectedValue(unavailableCmsError());

    const result = await getSportsStaticProps(buildContext, async () => {
      throw unavailableCmsError();
    });

    expect(result).toStrictEqual({
      notFound: true,
      revalidate: 60,
    });
  });

  it('keeps page errors strict when the global CMS data is available', async () => {
    const error = new Error('page failed');
    mocks.getGlobalCMSData.mockResolvedValue({});

    await expect(
      getSportsStaticProps(buildContext, async () => {
        throw error;
      })
    ).rejects.toBe(error);
  });

  it('keeps runtime CMS failures strict', async () => {
    const error = unavailableCmsError();
    mocks.getGlobalCMSData.mockRejectedValue(error);

    await expect(
      getSportsStaticProps(
        { ...buildContext, revalidateReason: 'stale' },
        async () => ({ props: {} })
      )
    ).rejects.toBe(error);
  });
});
