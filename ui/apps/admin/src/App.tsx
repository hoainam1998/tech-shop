import type { JSX } from 'react';
import RoutesGroup from '@monorepo/router';
import routes from '@router/routes';

function App(): JSX.Element {
  return <RoutesGroup routes={routes} />;
}

export default App;
