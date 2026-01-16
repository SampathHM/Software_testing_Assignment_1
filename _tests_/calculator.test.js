import { divide } from "../src/calculator";

describe("divide function", () => {

    test("divides two positive numbers", () => {
        expect(divide(6, 3)).toBe(2);
    });  

    test("throws TypeError when first argument is not a number", () => {
        expect(() => divide("6", 3)).toThrow(TypeError);
    });

    test("throws TypeError when second argument is not a number", () => {
        expect(() => divide(6, "3")).toThrow(TypeError);
    });

    test("throws TypeError when first argument is NaN", () => {
        expect(() => divide(NaN, 3)).toThrow(TypeError);
    });

    test("throws TypeError when second argument is NaN", () => {
        expect(() => divide(6, NaN)).toThrow(TypeError);
    });

    test("throws Error when dividing by zero", () => {
        expect(() => divide(6, 0)).toThrow(Error);
    });
});
