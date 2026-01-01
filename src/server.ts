import { App } from './app';
import { UserRoute } from './routes/user.routes';
import 'reflect-metadata';

const app = new App([
  new UserRoute()
  ]);

app.listen();