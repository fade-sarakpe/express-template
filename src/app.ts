import { errorMiddleware } from "@/shared/middlewares/error.middleware";
import { Routes } from "@/shared/interfaces/routes.interface";
import cookieParser from "cookie-parser";
import compression from "compression";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import hpp from "hpp";

export class App {
  public app: express.Application;
  public port = 3000

  constructor(routes: Routes[]) {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes(routes);
    this.initializeErrorHandling();
  }

  private initializeMiddlewares() {
    this.app.use(cors({ origin: '*', credentials: true, allowedHeaders: ['Content-Type'] }));
    this.app.use(hpp());
    this.app.use(helmet());
    this.app.use(compression());
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(cookieParser());
  }

   private initializeRoutes(routes: Routes[]) {
    routes.forEach(route => {
      console.log(`Initializing route: ${route.constructor.name}`);
      this.app.use('/', route.router);
    });
  }

  private initializeErrorHandling() {
    this.app.use(errorMiddleware);
  }

   public listen() {
    this.app.listen(this.port, () => {
      console.log(`=================================`);
      console.log(`🚀 App listening on the port ${this.port}`);
      console.log(`=================================`);
    });
  }
 
}
