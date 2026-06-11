const chai = require("chai");
const expect = chai.expect;

describe("Courses Route Logic", () => {

  const courses = [
    { id: 1, title: "Node.js Basics" },
    { id: 2, title: "MongoDB Essentials" }
  ];

  it("should return all courses", () => {
    expect(courses).to.be.an("array");
    expect(courses.length).to.equal(2);
  });

  it("should find course by id", () => {
    const course = courses.find(c => c.id === 1);

    expect(course).to.have.property("title");
    expect(course.title).to.equal("Node.js Basics");
  });

  it("should return undefined for invalid course", () => {
    const course = courses.find(c => c.id === 999);

    expect(course).to.be.undefined;
  });

});