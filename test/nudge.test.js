const test = require("node:test");
const assert = require("node:assert/strict");
const { transformTranslate } = require("../index.js");
const { polygon } = require("@turf/helpers");

test("nudging keeps the name and the original corner", () => {
  const board = polygon([[[0, 0, 1], [1, 0, 2], [0, 1, 3], [0, 0, 1]]], { name: "panel" });
  const moved = transformTranslate(board, 1, 90);
  assert.equal(moved.properties.name, "panel");
  assert.equal(moved.geometry.coordinates[0][0][2], 1);
  assert.notEqual(moved, board);
  assert.equal(board.geometry.coordinates[0][0][0], 0);
  assert.equal(typeof moved.geometry.coordinates[0][1][0], "number");
});

test("zero distance hands back the same board", () => {
  const board = polygon([[[0, 0], [1, 0], [0, 1], [0, 0]]], { name: "panel" });
  const moved = transformTranslate(board, 0, 90, { zTranslation: 0 });
  assert.equal(moved, board);
  assert.equal(moved.geometry.coordinates[0][0][0], 0);
});
