import { Typography } from '@/components/typography/typography';
import { FC } from 'react';
import { TResource } from './resources.types';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

type Props = TResource;

const ResourcesItem: FC<Props> = ({
  title,
  description,
  tags,
  url,
  ...props
}) => {
  const { t } = useTranslation();

  return (
    <Link
      target="_blank"
      className="flex-shrink-0 flex items-center gap-2"
      to={url}
      {...props}
    >
      <div>
        <LinkIcon />
      </div>
      <div className="flex flex-col">
        <div className="flex gap-2 items-center">
          <Typography variant="title">{title}</Typography>
          <div className="flex gap-1">
            {tags.map((tag, i) => (
              <Badge key={i}>{t(`tags.${tag}`)}</Badge>
            ))}
          </div>
        </div>
        <div>
          <Typography size="small" variant="label" className=" line-clamp-1">
            {description}
          </Typography>
        </div>
      </div>
    </Link>
  );
};

export { ResourcesItem };
