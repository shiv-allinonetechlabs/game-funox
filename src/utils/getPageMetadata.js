import { getTranslations } from 'next-intl/server';

export async function getPageMetadata(pageKey) {
  const t = await getTranslations('meta.' + pageKey);

  return {
    title: t('title'),
    description: t('description'),
  };
}
