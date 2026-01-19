import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(email: string, password: string, name: string) {
    const exists = await this.prisma.user.findUnique({ where: { email } });

    if (exists) {
      throw new BadRequestException('Correo ya utilizado');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });

    return {
      success: true,
      message: 'Usuario registrado correctamente',
    };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        throw new UnauthorizedException('Usuario inválido');
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
        throw new UnauthorizedException('Credenciales inválidas');
    }

    return this.Token(user.id, user.email);
  }

  private Token(userID: number, email: string) {
    const payload = { sub: userID, email };
    return {
        access_token: this.jwtService.sign(payload),
    };
  }
}