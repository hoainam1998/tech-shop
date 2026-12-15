import { memo, type JSX } from 'react';

function Header(): JSX.Element {
  return <header className="py-1 text-center text-white ts-bg-primary">header</header>;
}

export default memo(Header);
