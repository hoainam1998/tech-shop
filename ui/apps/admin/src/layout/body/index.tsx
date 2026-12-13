import type { JSX } from 'react/jsx-runtime';
import { Outlet } from 'react-router';
import NavigateBar from '@components/navigate-bar';

function Body(): JSX.Element {
  return (
    <section className="w-100 bg-danger-subtle">
      <NavigateBar />
      <div className="p-2">
        <Outlet />
      </div>
    </section>
  );
}

export default Body;
