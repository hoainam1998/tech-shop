import type { JSX } from 'react/jsx-runtime';
import { memo } from 'react';

function Footer(): JSX.Element {
  return <footer className="bg-light text-center py-1">footer</footer>;
}

export default memo(Footer);
