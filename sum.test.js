import { sum } from "./sum.js"
describe("all tests", () => {
    test('adds 1 + 2 to equal 3', () => {
        expect(sum(1, 2)).toBe(3);
    })
    test("add 1 and 2", () => {
        expect(sum(4, 5)).toBe(9)
    })
})
