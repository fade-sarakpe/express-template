import { Router } from "express";
import { Routes } from "@/interfaces/routes.interface";
import { UserController } from "@/controllers/user.controller";

export class UserRoute implements Routes {
    public path = "/users";
    public router = Router();
    public controller = new UserController();

    constructor() {
        this.initRoutes();
    }

    private initRoutes() {
        this.router.get(`${this.path}`, this.controller.getUserData);
        this.router.post(`${this.path}`, this.controller.createUser);
    }
}