import { Typography } from '@/components/typography/typography';
import { ContentPlaceholder } from '@/components/placeholder/content-placeholder';
import { LucideTriangleAlert } from 'lucide-react';

const HelpPage = () => {
  return (
    <div className="h-full">
      <ContentPlaceholder className="h-full" icon={LucideTriangleAlert}>
        <Typography variant="title">
          Cette section est en cours de développement
        </Typography>
      </ContentPlaceholder>
    </div>
  );
};

export default HelpPage;
