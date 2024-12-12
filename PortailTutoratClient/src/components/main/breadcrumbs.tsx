import { FC, Fragment } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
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
      <BreadcrumbItem key={'rootBreadcrumb'} className="hidden md:block">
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

    let absoluteRoute = '';

    return segments.map((segment, i) => {
      const segmentKey = segment as keyof typeof routes;
      const route = routes[segmentKey];

      const isCurrentPage = i == segments.length - 1;

      absoluteRoute += '/' + segmentKey;

      return (
        <Fragment key={i}>
          {isCurrentPage ? (
            <BreadcrumbItem className="">
              <BreadcrumbPage>
                <Link to={absoluteRoute}>
                  {route
                    ? t(`sidebar.${route.breadcrumb}`)
                    : t('appointment.label')}
                </Link>
              </BreadcrumbPage>
            </BreadcrumbItem>
          ) : (
            <BreadcrumbItem className="hidden md:block">
              <BreadcrumbLink>
                <Link to={absoluteRoute}>
                  {route ? t(`sidebar.${route.breadcrumb}`) : segmentKey}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
          )}
          {segments.length - 1 !== i && (
            <BreadcrumbSeparator className="hidden md:block" />
          )}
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
