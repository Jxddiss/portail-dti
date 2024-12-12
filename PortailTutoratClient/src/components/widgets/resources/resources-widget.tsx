import { ComponentProps, FC } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { Info } from 'lucide-react';
import { TResource } from './resources.types';
import { ResourcesItem } from './resources-item';

type Props = ComponentProps<typeof Widget>;

const fakeResourcesData: TResource[] = [
  {
    title: 'CCMDD',
    description: "Un outil indispensable pour l'apprentissage du français",
    tags: ['french'],
    url: 'https://ameliofrancais.ccdmd.qc.ca/',
  },
  {
    title: 'W3 Schools',
    description:
      "Un site web rempli de ressources pour apprendre à coder dans tous les languages de programmations souhaités, remplis de tutoriels intéressants et d'exercices",
    tags: ['programming'],
    url: 'https://www.w3schools.com/',
  },
  {
    title: 'Mathletics',
    description: 'The world’s leading online math program',
    tags: ['math'],
    url: 'https://www.mathletics.com/ca/',
  },
  {
    title: 'PluralSight',
    description:
      'Develop critical tech skills. Cut cycle times. Build happier, healthier tech teams. And innovate smarter using AI. All with Pluralsight.',
    tags: ['programming'],
    url: 'https://www.pluralsight.com/',
  },
  {
    title: 'Code Academy',
    description:
      'Une panoplie de cours pour approfondir vos connaissances en programmation.',
    tags: ['programming'],
    url: 'https://www.codecademy.com/',
  },
  {
    title: 'Brilliant',
    description:
      "Un site offrant des exercices d'apprentissage par jour pour une grande variété de sujets.",
    tags: ['math'],
    url: 'https://brilliant.org/',
  },
];

const ResourcesWidget: FC<Props> = ({ className, ...props }) => {
  const { t } = useTranslation();

  return (
    <Widget
      variant="rounded"
      className={cn(
        'flex flex-col gap-4 bg-chart-3 text-background max-h-80 lg:max-h-full',
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        <Info />
        <Typography tag="h3" variant="title" className="">
          {t('resourcesWidget.title')}
        </Typography>
      </div>
      <List className="lg:min-h-52 lg:h-0">
        {fakeResourcesData.map((r, i) => (
          <ResourcesItem key={i} {...r} />
        ))}
      </List>
    </Widget>
  );
};

export { ResourcesWidget };
