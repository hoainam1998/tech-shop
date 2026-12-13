import { Navigate } from 'react-router';
import { v4 as uuidv4 } from 'uuid';
import categoryIcon from '@monorepo/assets/images/icons/category.svg';
import homeIcon from '@monorepo/assets/images/icons/home.svg';
import Home from '@views/home';
import Login from '@views/login';
import All from '@views/all';
import Category from '@views/category';
import { type RouteType } from '@interfaces';
import { login, home, all, category } from './paths';

export const menus = [
  {
    index: true,
    id: uuidv4(),
    component: () => <Navigate replace to={all} />,
  },
  {
    path: all,
    isMenuItem: true,
    name: 'all',
    icon: homeIcon,
    id: uuidv4(),
    component: All,
  },
  {
    path: category,
    isMenuItem: true,
    name: 'category',
    id: uuidv4(),
    icon: categoryIcon,
    component: Category,
  },
];

export default [
  {
    path: home,
    component: Home,
    name: 'home',
    id: uuidv4(),
    children: menus,
  },
  {
    path: login,
    id: uuidv4(),
    component: Login,
  },
] as RouteType[];
