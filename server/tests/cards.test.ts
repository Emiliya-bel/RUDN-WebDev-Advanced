import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

beforeEach(resetDb);

afterAll(async () => {
  await pool.end();
});

async function loginAs(email: string) {
  const agent = request.agent(app);
  const res = await agent.post("/auth/login")
    .send({ email, password: "qwerty123" });
  expect(res.status).toBe(200);
  return agent;
}

describe("GET /cards", () => {
  it("возвращает три карточки без входа", async () => {
    const res = await request(app).get("/cards");

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(3);
  });
});

describe("POST /cards", () => {
  it("без входа отвечает 401", async () => {
    const res = await request(app).post("/cards")
      .send({ title: "Новая карточка" });

    expect(res.status).toBe(401);
  });

  it("после входа создаёт нужную карточку", async () => {
    const agent = await loginAs("anna@example.com");
    const res = await agent.post("/cards")
      .send({ title: "Новая карточка" });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Новая карточка");
  });
});

describe("DELETE /cards/:id", () => {
  it("без входа отвечает 401", async () => {
    const res = await request(app).delete("/cards/1");
    expect(res.status).toBe(401);
  });

  it("владелец удаляет свою карточку", async () => {
    const agent = await loginAs("anna@example.com");
    const res = await agent.delete("/cards/1");

    expect(res.status).toBe(204);
  });

  it("чужая карточка не удаляется обычным пользователем", async () => {
    const agent = await loginAs("anna@example.com");
    const res = await agent.delete("/cards/3");

    expect(res.status).toBe(403);

    const board = await agent.get("/cards");
    expect(board.status).toBe(200);
    expect(board.body).toContainEqual(
      expect.objectContaining({ id: "3" })
    );
  });

  it("модератор удаляет чужую карточку", async () => {
    const agent = await loginAs("boris@example.com");
    const res = await agent.delete("/cards/1");

    expect(res.status).toBe(204);
  });

  it("несуществующая карточка даёт 404", async () => {
    const agent = await loginAs("anna@example.com");
    const res = await agent.delete("/cards/999");

    expect(res.status).toBe(404);
  });

  it("негодный ID даёт 400", async () => {
    const agent = await loginAs("anna@example.com");
    const res = await agent.delete("/cards/abc");

    expect(res.status).toBe(400);
  });
});

describe("Владелец карточки", () => {
  it("владелец определяется по токену, а не по телу запроса", async () => {
    const creator = request.agent(app);
    const credentials = {
      email: "ivan@example.com",
      password: "test1234",
    };

    const registered = await creator.post("/auth/register")
      .send(credentials);
    expect(registered.status).toBe(201);

    const loggedIn = await creator.post("/auth/login")
      .send(credentials);
    expect(loggedIn.status).toBe(200);

    const created = await creator.post("/cards")
      .send({ title: "Карточка Ивана", ownerId: "1" });
    expect(created.status).toBe(201);

    const anna = await loginAs("anna@example.com");
    const forbidden = await anna.delete(`/cards/${created.body.id}`);
    expect(forbidden.status).toBe(403);

    const own = await creator.delete(`/cards/${created.body.id}`);
    expect(own.status).toBe(204);
  });
});