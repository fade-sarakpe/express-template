import { NextFunction, Request, Response } from "express";
import { UserService } from "@/services/user.services";
import { CreateUserDto } from "@/dtos/user.dto";
import { validateDto } from "@/utils/validateDto";

export class UserController {
  private UserService = new UserService();

  public getUserData = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const response = await this.UserService.findAll();
      res.status(200).send(response);
    } catch (err) {
      next(err);
    }
  };

  public createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
     const user = await validateDto(CreateUserDto, req.body);
      const response = await this.UserService.create(user);
      res.status(200).send(response);
    } catch (err) {
      next(err);
    }
  };
}
