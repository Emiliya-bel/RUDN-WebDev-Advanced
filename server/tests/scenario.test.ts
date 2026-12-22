import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

beforeEach(resetDb);

afterAll(async () => {
  await pool.end();
});

describe("Сценарий нового пользователя", () => {
  it("регистрация, вход, создание, удаление и выход", async () => {
    const agent = request.agent(app);
    const credentials = {
      email: "student@example.com",
      password: "test1234",
    };

    const registered = await agent.post("/auth/register")
      .send(credentials);
    expect(registered.status).toBe(201);

    const beforeLogin = await agent.post("/cards")
      .send({ title: "Моя карточка" });
    expect(beforeLogin.status).toBe(401);

    const loggedIn = await agent.post("/auth/login")
      .send(credentials);
    expect(loggedIn.status).toBe(200);

    const created = await agent.post("/cards")
      .send({ title: "Моя карточка" });
    expect(created.status).toBe(201);

    const board = await agent.get("/cards");
    expect(board.status).toBe(200);
    expect(board.body).toContainEqual(
      expect.objectContaining({
        id: created.body.id,
        title: "Моя карточка",
      })
    );

    const foreign = await agent.delete("/cards/1");
    expect(foreign.status).toBe(403);

    const own = await agent.delete(`/cards/${created.body.id}`);
    expect(own.status).toBe(204);

    const logout = await agent.post("/auth/logout");
    expect(logout.status).toBe(204);

    const afterLogout = await agent.post("/cards")
      .send({ title: "Ещё одна карточка" });
    expect(afterLogout.status).toBe(401);
  });
});