import type { JSX } from 'react/jsx-runtime';
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import { List } from '@monorepo/components';
import { type NavigateRouteType } from '@monorepo/types';

type NavigateBarProps = {
  items: NavigateRouteType[];
};

function NavigateBar({ items }: NavigateBarProps): JSX.Element {
  return (
    <Breadcrumb
      listProps={{
        className: 'navigate-bar py-1 bg-white m-0',
      }}>
      <List<NavigateRouteType>
        items={items}
        renderItem={(item) => (
          <Breadcrumb.Item
            key={item.id}
            href={item.href}
            active={item.active}
            linkProps={{
              className: 'text-decoration-none text-black px-1',
            }}>
            {item.name}
          </Breadcrumb.Item>
        )}
      />
    </Breadcrumb>
  );
}

export default NavigateBar;
