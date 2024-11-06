import { ComponentProps, FC } from 'react';
import { Widget } from '../../grid/widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { Info } from 'lucide-react';

type Props = ComponentProps<typeof Widget>;

const stepColorsStyles = {
  green: 'bg-green-300',
  purple: ' bg-purple-300',
  pink: 'bg-pink-300',
  blue: 'bg-blue-300',
};

const fakeResourcesData = [
  {
    title: 'CCMDD',
    description: 'Lorem ipsum abs ka iiinmo uhguh ygfgy ijhij k yghguhu',
    tag: 'Français',
  },
  {
    title: 'Progression',
    description: 'Lorem ipsum abs ka iiinmo uhguh ygfgy ijhij k yghguhu',
    tag: 'Programmation',
  },
  {
    title: 'MathLeFun',
    description: 'Lorem ipsum abs ka iiinmo uhguh ygfgy ijhij k yghguhu',
    tag: 'Mathématique',
  },
  {
    title: 'MathLeFun',
    description: 'Lorem ipsum abs ka iiinmo uhguh ygfgy ijhij k yghguhu',
    tag: 'Mathématique',
  },
];

const ResourcesWidget: FC<Props> = ({ className }) => {
  const { t } = useTranslation();

  return (
    <Widget
      variant='rounded'
      className={cn(
        'p-8 flex flex-col gap-4 bg-chart-3 text-background',
        className
      )}
    >
      <div className='flex items-center gap-2'>
        <Info />
        <Typography tag='h3' variant='title' className=''>
          {t('resourcesWidget.title')}
        </Typography>
      </div>
      <List className=''>
        {fakeResourcesData.map((r, i) => (
          <div key={i} className='flex items-center gap-6'>
            <div>
              <Typography size='xlarge'>{r.title}</Typography>
            </div>
          </div>
        ))}
      </List>
    </Widget>
  );
};

export { ResourcesWidget };
