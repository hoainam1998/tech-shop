import type { RouteType, NavigateRouteType } from '@monorepo/types';

/**
 * Linking routes object by order child to parent.
 * @class
 */
class Node {
  private _item: Pick<RouteType, 'name' | 'path' | 'id'>;
  private _previous?: Node;
  private _active: boolean = true;
  static routes: NavigateRouteType[] = [];

  constructor(item: RouteType) {
    this._item = {
      id: item.id,
      name: item.name,
      path: item.path,
    };
  }

  /**
   * Select the routes path.
   * @param paths - The routes path.
   */
  private pathJoining(paths: string[]): void {
    if (this.Previous) {
      paths.unshift(this.Previous.Path);
      this.pathJoining.call(this.Previous, paths);
    }
  }

  get Raw() {
    return {
      id: this._item.id,
      name: this._item.name!,
      href: this.NavigatePaths,
      active: this.Active,
    };
  }

  set Active(active: boolean) {
    this._active = active;
  }

  get Active() {
    return this._active;
  }

  get Path() {
    return this._item.path || '';
  }

  get NavigatePaths() {
    const paths: string[] = [];
    this.pathJoining(paths);
    paths.push(this.Path);
    return `/${paths.join('/')}`;
  }

  set Previous(node: Node) {
    this._previous = node;
  }

  get Previous(): Node | undefined {
    return this._previous;
  }

  /**
   * Liking the child route.
   * @param item - The parent route
   * @returns The child route node.
   */
  linking(item: RouteType): Node {
    const node = new Node(item);
    node.Previous = this;
    this.Active = false;
    node.Active = true;
    if (Node.routes.length === 0) {
      Node.routes.push(this.Raw);
    }
    Node.add(node.Raw);
    return node;
  }

  /**
   * Adding a route node to a collection.
   * @static
   * @param item - The route information.
   */
  static add(item: NavigateRouteType): void {
    if (!Node.routes.some((route) => route.id === item.id)) {
      Node.routes.push(item);
    }
  }

  /**
   * Clear all routes in the collection.
   */
  static clear(): void {
    Node.routes = [];
  }
}

/**
 * Linking the child route with own parent. Return the routes list.
 * @param paths - The list of current routes path.
 * @param routes - The default routes list.
 * @returns The linking routes.
 */
const createNavigateChain = (paths: string[], routes: RouteType[]): NavigateRouteType[] => {
  /**
   * Finding the routes include in paths.
   * @param innerRoutes - The routes list.
   * @returns All routes include in paths.
   */
  const filter = (innerRoutes: RouteType[]): RouteType[] =>
    innerRoutes.filter((menu) => paths.includes(menu.path || ''));

  /**
   * Finding all the routes include in the paths.
   * @param routes - The default routes list.
   * @returns All the routes matched.
   */
  const queueFilter = (routes: RouteType[]): RouteType[] => {
    let a: RouteType[] = [];
    return routes.reduce<RouteType[]>((pathArray, route) => {
      a = pathArray.concat(filter([route]));
      if (route.children) {
        a = a.concat(queueFilter(route.children));
      }
      return a;
    }, []);
  };

  const items = queueFilter(routes);

  Node.clear();
  let n: Node | undefined;

  /**
   * Liking parent route to own child.
   */
  while (items.length) {
    const current = items.pop();
    const previous = items[items.length - 1];

    if (current) {
      if (previous) {
        n = new Node(previous).linking(current);
      } else {
        if (n) {
          n = n.linking(current);
        } else {
          n = new Node(current);
        }
      }
    }
  }

  return Node.routes;
};

export default createNavigateChain;
