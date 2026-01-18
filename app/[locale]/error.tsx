"use client";

import {useTranslations} from 'next-intl';
import {ErrorView} from '../../components/ErrorView';
import {useEffect} from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('Error');

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorView 
      statusCode={500}
      title={t('serverError.title')}
      description={t('serverError.description')}
      actionText={t('backHome')}
    />
  );
}
