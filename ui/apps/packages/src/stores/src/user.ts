import { v4 as uuidv4 } from 'uuid';
import Store from './store';
import type { UserLoggedType, UserLoggedStoreType } from '@monorepo/types';
import { SEX } from '@monorepo/enums';
import { UserStorage } from '@monorepo/storages';

const dummyUser: UserLoggedType = {
  userId: uuidv4(),
  name: 'my name',
  sex: SEX.MALE,
  avatar: 'https://picsum.photos/200/300',
  email: 'my_email123@gmail.com',
};

const getGender = (user: UserLoggedType): string => {
  return user.sex === SEX.MALE ? 'Mr' : 'Ms';
};

const userMerging = (user: UserLoggedType): Required<UserLoggedStoreType> => {
  return { ...user, genderPrefix: getGender(user) };
};

class UserStore extends Store<UserLoggedStoreType | null> {
  constructor() {
    super(userMerging(dummyUser));
  }

  setUser(user: UserLoggedType): void {
    const apiKey = user.apiKey;
    UserStorage.setItem(apiKey);
    delete user.apiKey;
    this.CurrentStore = userMerging(user);
    UserStorage.setItem(this.CurrentStore);
  }
}

export default new UserStore();
