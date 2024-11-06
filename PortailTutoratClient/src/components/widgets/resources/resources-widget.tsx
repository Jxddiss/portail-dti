import { ComponentProps, FC } from 'react';
import { Widget } from '../../grid/widget';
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
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec dignissim interdum lorem, eleifend varius velit consequat ac. Fusce eu mollis orci. Praesent eu enim quis mauris rutrum gravida. In a tellus id elit pellentesque ultricies. Suspendisse sed commodo est.',
    tags: ['french'],
    url: 'https://ameliofrancais.ccdmd.qc.ca/',
  },
  {
    title: 'Progression',
    description:
      'Morbi quis mi eu neque convallis congue. Morbi quam tortor, aliquet ac nibh ac, pharetra cursus tellus. Nunc a arcu eget massa scelerisque posuere sit amet sed leo.',
    tags: ['programming', 'math'],
    url: '#',
  },
  {
    title: 'MathLeFun',
    description:
      'Interdum et malesuada fames ac ante ipsum primis in faucibus.',
    tags: ['math'],
    url: '#',
  },
  {
    title: 'MathLeFun',
    description:
      'Phasellus nibh nunc, consequat sit amet rutrum nec, hendrerit nec augue. Nunc vulputate tincidunt nunc id laoreet.',
    tags: ['math'],
    url: '#',
  },
  {
    title: 'MathLeFun',
    description:
      'Phasellus nibh nunc, consequat sit amet rutrum nec, hendrerit nec augue. Nunc vulputate tincidunt nunc id laoreet.',
    tags: ['math'],
    url: '#',
  },
  {
    title: 'MathLeFun',
    description:
      'Phasellus nibh nunc, consequat sit amet rutrum nec, hendrerit nec augue. Nunc vulputate tincidunt nunc id laoreet.',
    tags: ['math'],
    url: '#',
  },
];

const ResourcesWidget: FC<Props> = ({ className, ...props }) => {
  const { t } = useTranslation();

  return (
    <Widget
      variant='rounded'
      className={cn(
        'flex flex-col gap-4 bg-chart-3 text-background max-h-80 lg:max-h-full',
        className
      )}
      {...props}
    >
      <div className='flex items-center gap-2'>
        <Info />
        <Typography tag='h3' variant='title' className=''>
          {t('resourcesWidget.title')}
        </Typography>
      </div>
      <List className='lg:min-h-52 lg:h-0'>
        {fakeResourcesData.map((r, i) => (
          <ResourcesItem key={i} {...r} />
        ))}
      </List>
    </Widget>
  );
};

export { ResourcesWidget };
