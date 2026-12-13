import type { JSX } from 'react/jsx-runtime';
import { NavLink } from 'react-router';
import { List } from '@monorepo/components';
import { clsx } from '@utils';
import type { RouteType } from '@interfaces';
import { menus } from '@router/routes';
import { home } from '@router/paths';

const DEFAULT_PATH: string = `/${home}`;

/**
 * Render menu list.
 * @param {RouteType[]} menus - The routes navigate.
 * @returns {JSX.Element} - The menu list.
 */
const renderList = (menus: RouteType[]): JSX.Element => {
  return (
    <ul className="p-2">
      <List<RouteType>
        items={menus}
        renderItem={(item) => {
          if (item.children) {
            return <li className="mb-2">{renderList(item.children)}</li>;
          } else {
            return (
              <li key={item.id} role="button" className="mb-2">
                <NavLink
                  key={item.id}
                  to={item.path || DEFAULT_PATH}
                  className={({ isActive }) =>
                    clsx(
                      isActive
                        ? 'ts-bg-primary text-white border border-2 rounded-2 border-white overflow-hidden'
                        : 'text-black',
                      'py-1 px-2 text-decoration-none d-flex align-items-center text-capitalize',
                    )
                  }>
                  {item.icon && <img width="20" className="me-1" src={item.icon} alt="category" />}
                  {item.name}
                </NavLink>
              </li>
            );
          }
        }}
      />
    </ul>
  );
};

type MenuPropsType = {
  className: string[] | string;
};

function Menu({ className }: MenuPropsType): JSX.Element {
  const menuItems = menus.filter((item) => item.isMenuItem);

  return (
    <section
      className={clsx(
        'border rounded-2 border-dark-subtle bg-warning-subtle overflow-auto',
        className,
      )}>
      {renderList(menuItems)}
    </section>
  );
}

export default Menu;
