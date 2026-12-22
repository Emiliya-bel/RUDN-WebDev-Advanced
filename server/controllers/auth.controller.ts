
import type { Request, Response } from "express";
import * as usersRepository from "../repositories/users.repository.ts";
import { createToken } from "../token.ts";

export async function register(req: Request, res: Response) {
  const { email, password } = req.body || {};

  if (!email || !password) {
    res.status(400).json({ error: "email и password обязательны" });
    return;
  }

  try {
    const existingUser = await usersRepository.findUserByEmail(email);

    if (existingUser) {
      res.status(409).json({ error: "Пользователь уже существует" });
      return;
    }

    const user = await usersRepository.createUser(email, password);

    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка регистрации" });
  }
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body || {};

  try {
    const user = await usersRepository.findUserByEmail(email);

    if (!user || user.password !== password) {
      res.status(401).json({ error: "Неверные учётные данные" });
      return;
    }

    const token = createToken(user.id, user.role);

    res.setHeader(
      "Set-Cookie",
      `token=${token}; HttpOnly; Path=/; SameSite=Lax`
    );

    res.json({
      id: user.id,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка входа" });
  }
}

export function logout(_req: Request, res: Response) {
  res.setHeader(
    "Set-Cookie",
    "token=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax"
  );

  res.status(204).end();
}
