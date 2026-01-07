import { UserRepository } from "@/repositories/UserRepository";
import { UserRepositoryImpl } from "@/repositories/UserRepositoryImpl";
import { CreateUserDto } from "@/dtos/user.dto";
import { User } from "@prisma/client";
import { prisma } from "@/db/prisma";

export class UserService {
    private userRepository: UserRepository;
    constructor() {
        this.userRepository = new UserRepositoryImpl();
    }

  async findAll(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async findById(id: number): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  async create(dto: CreateUserDto): Promise<User> {
    return this.userRepository.create({ ...dto, id: 0 });
  }
}