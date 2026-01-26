import { App } from './app';
import { UserRoute } from '@/modules/user/user.routes';
import 'reflect-metadata';

const app = new App([
  new UserRoute()
  ]);

app.listen();