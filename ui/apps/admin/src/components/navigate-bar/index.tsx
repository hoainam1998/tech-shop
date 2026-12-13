import { useLocation } from 'react-router';
import { useMemo, type JSX } from 'react';
import { Breadcrumb } from '@monorepo/components';
import { createNavigateChain } from '@monorepo/helpers';
import type { NavigateRouteType } from '@interfaces';
import defaultRoutes from '@router/routes';

function NavigateBar(): JSX.Element {
  const location = useLocation();

  const routes = useMemo<NavigateRouteType[]>(() => {
    const paths = location.pathname.match(/\w+/gm);
    return paths ? createNavigateChain(paths, defaultRoutes) : [];
  }, [location]);

  return <Breadcrumb items={routes} />;
}

export default NavigateBar;
