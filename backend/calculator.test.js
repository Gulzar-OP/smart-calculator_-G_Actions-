import { describe, test, expect } from "vitest";

import {
    add,
    subtract,
    multiply,
    divide
} from "./calculator.js";

describe("Calculator Unit Tests", () => {

    test("Addition of two numbers", () => {
        expect(add(20, 10)).toBe(30);
    });

    test("Subtraction of two numbers", () => {
        expect(subtract(20, 10)).toBe(10);
    });

    test("Multiplication of two numbers", () => {
        expect(multiply(20, 10)).toBe(200);
    });

    test("Division of two numbers", () => {
        expect(divide(20, 10)).toBe(2);
    });

    test("Division by zero should throw error", () => {
        expect(() => divide(20, 0))
            .toThrow("Cannot divide by zero");
    });

    test("Addition of negative numbers", () => {
        expect(add(-10, -20)).toBe(-30);
    });

    test("Multiplication with zero", () => {
        expect(multiply(20, 0)).toBe(0);
    });

    test("Addition of decimal numbers", () => {
        expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });

});