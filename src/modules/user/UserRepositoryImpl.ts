import { UserRepository } from "./UserRepository";
import { prisma } from "@/db/prisma";
import { User } from "@prisma/client";


export class UserRepositoryImpl implements UserRepository {
  async findAll(): Promise<User[]> {
    const result = await prisma.user.findMany();
    return result;
  }

  async findById(id: number): Promise<User | null> {
    const result = await prisma.user.findUnique({
      where: {
        id,
      },
    });
    return result || null;
  }

  async create(user: User): Promise<User> {
    const result = await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        age: user.age,
      }
    });
    return result;
  }
}
