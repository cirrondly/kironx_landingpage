import {useTranslations} from 'next-intl';
import {ErrorView} from '../../components/ErrorView';

export default function NotFound() {
  const t = useTranslations('Error');

  return (
    <ErrorView 
      statusCode={404}
      title={t('notFound.title')}
      description={t('notFound.description')}
      actionText={t('backHome')}
    />
  );
}
