import { memo, type JSX } from 'react';
import Image from 'react-bootstrap/Image';
import Button from 'react-bootstrap/Button';
import { useUser } from '@contexts';
import { useEventHandler } from '@monorepo/hooks';

function PersonalBox(): JSX.Element | null {
  const user = useUser();

  const logout = useEventHandler(() => {
    if (user) {
      // TODO
    }
  }, [user]);

  const navigatingPersonal = useEventHandler(() => {
    if (user) {
      // TODO
    }
  }, [user]);

  if (user) {
    return (
      <section className="border border-2 rounded-2 border-secondary overflow-hidden px-2 py-2">
        <div className="py-2">
          <Image
            src={user.avatar}
            className="m-auto d-block"
            rounded
            width="120"
            height="120"
            alt="avatar"
          />
          <ul className="pt-2">
            <li className="d-flex align-items-center">
              <span className="fw-bold me-2">{user.genderPrefix}:</span>
              <span className="d-inline-block text-truncate w-100">{user.name}</span>
            </li>
            <li className="d-flex">
              <span className="fw-bold me-2">Email:</span>
              <span className="d-inline-block text-truncate w-100">{user.email}</span>
            </li>
          </ul>
        </div>
        <div className="border-top border-black border-2 pt-2 d-flex justify-content-between">
          <Button variant="light" size="sm" onClick={logout}>
            Logout
          </Button>
          <Button className="ts-bg-primary border-0" size="sm" onClick={navigatingPersonal}>
            Personal
          </Button>
        </div>
      </section>
    );
  }
  return null;
}

export default memo(PersonalBox);
