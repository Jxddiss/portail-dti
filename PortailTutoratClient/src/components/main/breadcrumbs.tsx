import { FC, Fragment } from 'react';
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

  const DisplayHomeBreadcrumb = () => {
    return (
      <BreadcrumbItem key={'rootBreadcrumb'} className='hidden md:block'>
        <BreadcrumbLink>
          <Link to={routes.home.url}>
            {t(`sidebar.${routes.home.breadcrumb}`)}
          </Link>
        </BreadcrumbLink>
      </BreadcrumbItem>
    );
  };

  const DisplayBreadcrumbs = () => {
    const segments = pathname.split('/').filter((s) => s);

    return segments.map((segment, i) => {
      const segmentKey = segment as keyof typeof routes;
      const route = routes[segmentKey];
      if (!route) return;

      return (
        <Fragment key={i}>
          <BreadcrumbItem className='hidden md:block'>
            <BreadcrumbLink>
              <Link to={absoluteRoutes[segmentKey]}>
                {t(`sidebar.${route.breadcrumb}`)}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          {segments.length - 1 !== i && <BreadcrumbSeparator />}
        </Fragment>
      );
    });
  };

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {isRoot ? <DisplayHomeBreadcrumb /> : <DisplayBreadcrumbs />}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export { MainBreadcrumbs };
