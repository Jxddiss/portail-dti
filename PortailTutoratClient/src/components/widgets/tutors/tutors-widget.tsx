import { ComponentProps, FC, useRef, useState } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { TutorsCard } from './tutors-card';
import { useGetUsersByRole } from '@/dao/hooks/use-users';
import { Role } from '@/enums/roles';
import { Input } from '@/components/ui/input';

type Props = ComponentProps<typeof Widget>;

const TutorsWidget: FC<Props> = ({ className, ...props }) => {
  const [search, setSearch] = useState('');
  const { data } = useGetUsersByRole(Role.Tutor);

  const searchRef = useRef<HTMLInputElement>(null);

  const { t } = useTranslation();

  const filteredData = data?.filter((d) => {
    const fullName = d.prénom + ' ' + d.nom;
    return fullName.toLowerCase().includes(search.toLowerCase());
  });

  const handleSearchChange = () => {
    if (!searchRef.current) return;
    setSearch(searchRef.current.value);
  };

  return (
    <Widget className={cn('flex flex-col gap-4', className)} {...props}>
      <div className="flex items-center gap-8 justify-between">
        <Typography tag="h3" variant="title">
          {t('tutorsWidget.title')}
        </Typography>

        <Input
          ref={searchRef}
          className="w-64"
          placeholder={t('tutorsWidget.searchButton')}
          onChange={handleSearchChange}
          value={search}
        />
      </div>

      <List className="h-72">
        {filteredData?.map((t, i) => {
          const tutor = {
            user: t,
            subject: { course: 'Informatique' },
            stars: 5,
          };
          return <TutorsCard key={i} {...tutor} />;
        })}
      </List>
    </Widget>
  );
};

export { TutorsWidget };
