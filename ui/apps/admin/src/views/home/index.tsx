import type { JSX } from 'react/jsx-runtime';
import { Footer } from '@monorepo/layout';
import Menu from '@layout/menu';
import Body from '@layout/body';
import Header from '@layout/header';
import PersonalBox from '@layout/personal-box';
import './style.scss';

function Home(): JSX.Element {
  return (
    <section className="d-flex flex-column vh-100">
      <Header />
      <section className="d-flex flex-fill">
        <div className="side-menu d-flex flex-column justify-content-between px-2 pt-2 gap-2">
          <Menu className="flex-fill" />
          <PersonalBox />
        </div>
        <Body />
      </section>
      <Footer />
    </section>
  );
}

export default Home;
