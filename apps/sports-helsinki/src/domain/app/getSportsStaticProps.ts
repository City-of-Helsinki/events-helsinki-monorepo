import type { ApolloClient, NormalizedCacheObject } from '@apollo/client';
import {
  HARDCODED_LANGUAGES,
  getGlobalCMSData,
  getLanguageOrDefault,
} from '@events-helsinki/components';
import type { GetStaticPropsContext, GetStaticPropsResult } from 'next';
import { staticGenerationLogger } from '../../logger';
import initializeSportsApolloClient from '../clients/sportsApolloClient';
import AppConfig from './AppConfig';

type SportsContext = {
  apolloClient: ApolloClient<NormalizedCacheObject>;
};

const CMS_OUTAGE_REVALIDATE_SECONDS = 60;

export type SportsGlobalPageProps<P = Record<string, unknown>> = {
  initialApolloState: NormalizedCacheObject;
} & Promise<GetStaticPropsResult<P>>;

export default async function getSportsStaticProps<P = Record<string, unknown>>(
  context: GetStaticPropsContext,
  tryToGetPageProps: (
    sportsContext: SportsContext
  ) => Promise<GetStaticPropsResult<P>>
) {
  const language = getLanguageOrDefault(context.locale);
  const apolloClient = initializeSportsApolloClient();
  const isBuild = context.revalidateReason === 'build';
  let globalCmsData: Awaited<ReturnType<typeof getGlobalCMSData>>;
  let globalCmsUnavailable = false;

  try {
    globalCmsData = await getGlobalCMSData({
      client: apolloClient,
      context,
    });
  } catch (e: unknown) {
    if (!isBuild) {
      staticGenerationLogger.error(
        `Error while generating a page (with locale "${context.locale}"):`,
        e
      );
      throw e;
    }

    // Don't fail the whole build because of a CMS outage:
    // render without the menus and regenerate the page soon.
    staticGenerationLogger.warn(
      `CMS unavailable during build (locale "${context.locale}"); ` +
        'generating without global menus and retrying via revalidation.',
      e
    );
    globalCmsData = { languages: HARDCODED_LANGUAGES };
    globalCmsUnavailable = true;
  }

  try {
    const result = await tryToGetPageProps({ apolloClient });
    const props =
      'props' in result
        ? {
            initialApolloState: apolloClient.cache.extract(),
            locale: language,
            ...globalCmsData,
            ...result.props,
          }
        : undefined;

    return {
      // Apply revalidate, allow it to be overwritten
      revalidate: AppConfig.defaultRevalidate,
      ...result,
      ...(globalCmsUnavailable
        ? { revalidate: CMS_OUTAGE_REVALIDATE_SECONDS }
        : {}),
      props,
    };
  } catch (e: unknown) {
    // The global CMS data failed too, so the page's own CMS data is most likely
    // unavailable as well. Skip the page for now and retry it via revalidation.
    if (isBuild && globalCmsUnavailable) {
      staticGenerationLogger.warn(
        `CMS unavailable during build (locale "${context.locale}"); skipping the page.`,
        e
      );

      return {
        notFound: true,
        revalidate: CMS_OUTAGE_REVALIDATE_SECONDS,
      };
    }

    staticGenerationLogger.error(
      `Error while generating a page (with locale "${context.locale}"):`,
      e
    );
    // Throw an error, because otherwise the NextJS generates a page that is always somehow broken:
    // The biggest issue here is with the translations: https://github.com/i18next/next-i18next/issues/1020.
    // The i18next instance is not ready to process translations when nextjs tries to render the error page.
    // When an error is thrown, the page regeneration is abandoned on errors,
    // so the last successful generation will stay in use in action!
    throw e;
  }
}
