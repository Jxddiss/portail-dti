import { FC } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { absoluteRoutes, routes } from '../router/routes.data';

type Props = {};

const MainBreadcrumbs: FC<Props> = () => {
  const { t } = useTranslation();

  const { pathname } = useLocation();

  const isRoot = pathname == routes.home.url;

  const displayHomeBreadcrumb = () => {
    return (
      <BreadcrumbItem className='hidden md:block'>
        <BreadcrumbLink>
          <Link to={routes.home.url}>
            {t(`sidebar.${routes.home.breadcrumb}`)}
          </Link>
        </BreadcrumbLink>
      </BreadcrumbItem>
    );
  };

  const displayBreadcrumbs = () => {
    const segments = pathname.split('/');

    return segments.map((segment, i) => {
      const segmentKey = segment as keyof typeof routes;
      const route = routes[segmentKey];
      if (!route) return;

      return (
        <>
          <BreadcrumbItem key={i} className='hidden md:block'>
            <BreadcrumbLink asChild>
              <Link to={absoluteRoutes[segmentKey]}>
                {t(`sidebar.${route.breadcrumb}`)}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          {segments.length - 2 !== i && <BreadcrumbSeparator />}
        </>
      );
    });
  };

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {isRoot ? displayHomeBreadcrumb() : displayBreadcrumbs()}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export { MainBreadcrumbs };
