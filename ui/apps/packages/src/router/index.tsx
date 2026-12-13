import { type JSX } from 'react/jsx-runtime';
import { Routes, Route } from 'react-router';
import { type RouteType } from '@monorepo/types';

/**
 * Render route groups.
 * @param {RouteType} routes - The route array.
 * @returns The route groups, rendered in Routes.
 */
const renderRoutes = (routes: RouteType[]): JSX.Element[] => {
  return routes.map((route) => {
    if (route.children && route.children.length > 0) {
      return (
        <Route key={route.id} path={route.path} element={route.component()}>
          {renderRoutes(route.children)}
        </Route>
      );
    } else {
      return (
        <Route key={route.id} path={route.path} index={route.index} element={route.component()} />
      );
    }
  });
};

type RoutesGroupProps = { routes: RouteType[] };

export default function RoutesGroup({ routes }: RoutesGroupProps): JSX.Element {
  return <Routes>{renderRoutes(routes)}</Routes>;
}
