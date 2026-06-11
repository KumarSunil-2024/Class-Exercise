const request = require("supertest");
const chai = require("chai");

const expect = chai.expect;

const app = require("../app");

describe("Users API Integration Tests", () => {
  it("GET /api/users should return all users", async () => {
    const res = await request(app).get("/api/users");

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array");
    expect(res.body.length).to.equal(2);
  });

  it("GET /api/users/1 should return user details", async () => {
    const res = await request(app).get("/api/users/1");

    expect(res.status).to.equal(200);
    expect(res.body.name).to.equal("John");
  });

  it("GET /api/users/999 should return 404", async () => {
    const res = await request(app).get("/api/users/999");

    expect(res.status).to.equal(404);
    expect(res.body.message).to.equal("User not found");
  });
});
