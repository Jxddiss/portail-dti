import { ComponentProps, FC } from 'react';
import { Widget } from '../../grid/widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { Translation } from '@/i18n';

type Props = ComponentProps<typeof Widget>;

const stepColorsStyles = {
  green: 'bg-green-300',
  purple: ' bg-purple-300',
  pink: 'bg-pink-300',
  blue: 'bg-blue-300',
};

type TStep = {
  color: string;
  label: keyof Translation['tutorialWidget'];
};

const steps: TStep[] = [
  {
    color: stepColorsStyles.green,
    label: 'step1',
  },
  {
    color: stepColorsStyles.purple,
    label: 'step2',
  },
  {
    color: stepColorsStyles.pink,
    label: 'step3',
  },
  {
    color: stepColorsStyles.blue,
    label: 'step4',
  },
];

const TutorialWidget: FC<Props> = ({ className, ...props }) => {
  const { t } = useTranslation();

  return (
    <Widget
      variant='rounded'
      className={cn('flex flex-col gap-4 bg-secondary', className)}
      {...props}
    >
      <Typography tag='h3' variant='title'>
        {t('tutorialWidget.title')}
      </Typography>
      <List className=''>
        {steps.map((s, i) => (
          <div key={i} className='flex items-center gap-6'>
            <div
              className={cn(
                'w-11 h-11 flex-shrink-0 flex justify-center items-center rounded-full text-background',
                s.color
              )}
            >
              <Typography variant='title' size='large'>
                {i + 1}
              </Typography>
            </div>
            <div>
              <Typography size='xlarge'>
                {t(`tutorialWidget.${s.label}`)}
              </Typography>
            </div>
          </div>
        ))}
      </List>
    </Widget>
  );
};

export { TutorialWidget };
