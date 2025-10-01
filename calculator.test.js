const { add, subtract, multiply, divide, square, squareRoot } = require('./calculator');

describe('Calculator', () => {
    describe('add()', () => {
        it('should add two positive numbers', () => {
            expect(add(1, 2)).toBe(3);
        });

        it('should add positive and negative numbers', () => {
            expect(add(-1, 2)).toBe(1);
            expect(add(1, -2)).toBe(-1);
        });

        it('should add two negative numbers', () => {
            expect(add(-1, -2)).toBe(-3);
        });

        it('should add zero to a number', () => {
            expect(add(5, 0)).toBe(5);
            expect(add(0, 5)).toBe(5);
        });

        it('should throw an error if arguments are not numbers', () => {
            expect(() => add('1', 2)).toThrow('Both arguments must be numbers');
            expect(() => add(1, '2')).toThrow('Both arguments must be numbers');
            expect(() => add('1', '2')).toThrow('Both arguments must be numbers');
            expect(() => add(null, 2)).toThrow('Both arguments must be numbers');
            expect(() => add(undefined, 2)).toThrow('Both arguments must be numbers');
        });
    });

    describe('subtract()', () => {
        it('should subtract two numbers', () => {
            expect(subtract(5, 3)).toBe(2);
            expect(subtract(3, 5)).toBe(-2);
        });

        it('should subtract negative numbers', () => {
            expect(subtract(-1, -2)).toBe(1);
            expect(subtract(-1, 2)).toBe(-3);
        });

        it('should throw an error if arguments are not numbers', () => {
            expect(() => subtract('1', 2)).toThrow('Both arguments must be numbers');
            expect(() => subtract(1, '2')).toThrow('Both arguments must be numbers');
        });
    });

    describe('multiply()', () => {
        it('should multiply two numbers', () => {
            expect(multiply(2, 3)).toBe(6);
            expect(multiply(-2, 3)).toBe(-6);
            expect(multiply(-2, -3)).toBe(6);
        });

        it('should multiply by zero', () => {
            expect(multiply(5, 0)).toBe(0);
            expect(multiply(0, 5)).toBe(0);
        });

        it('should throw an error if arguments are not numbers', () => {
            expect(() => multiply('1', 2)).toThrow('Both arguments must be numbers');
            expect(() => multiply(1, '2')).toThrow('Both arguments must be numbers');
        });
    });

    describe('divide()', () => {
        it('should divide two numbers', () => {
            expect(divide(6, 3)).toBe(2);
            expect(divide(5, 2)).toBe(2.5);
        });

        it('should divide negative numbers', () => {
            expect(divide(-6, 3)).toBe(-2);
            expect(divide(6, -3)).toBe(-2);
            expect(divide(-6, -3)).toBe(2);
        });

        it('should throw an error if dividing by zero', () => {
            expect(() => divide(5, 0)).toThrow('Division by zero is not allowed');
        });

        it('should throw an error if arguments are not numbers', () => {
            expect(() => divide('1', 2)).toThrow('Both arguments must be numbers');
            expect(() => divide(1, '2')).toThrow('Both arguments must be numbers');
        });
    });
});


describe('square()', () => {
    it('should square a positive number', () => {
        expect(square(3)).toBe(9);
        expect(square(4)).toBe(16);
    });

    it('should square a negative number', () => {
        expect(square(-3)).toBe(9);
        expect(square(-4)).toBe(16);
    });

    it('should square zero', () => {
        expect(square(0)).toBe(0);
    });

    it('should throw an error if argument is not a number', () => {
        expect(() => square('3')).toThrow('Argument must be a number');
        expect(() => square(null)).toThrow('Argument must be a number');
        expect(() => square(undefined)).toThrow('Argument must be a number');
    });
});

describe('squareRoot()', () => {
    it('should calculate square root of positive numbers', () => {
        expect(squareRoot(9)).toBe(3);
        expect(squareRoot(16)).toBe(4);
        expect(squareRoot(0)).toBe(0);
    });

    it('should calculate square root of decimal numbers', () => {
        expect(squareRoot(2.25)).toBe(1.5);
    });

    it('should throw an error for negative numbers', () => {
        expect(() => squareRoot(-1)).toThrow('Cannot calculate square root of negative number');
        expect(() => squareRoot(-9)).toThrow('Cannot calculate square root of negative number');
    });

    it('should throw an error if argument is not a number', () => {
        expect(() => squareRoot('9')).toThrow('Argument must be a number');
        expect(() => squareRoot(null)).toThrow('Argument must be a number');
    });
});