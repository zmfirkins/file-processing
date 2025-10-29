const { calculateSum, findHighest, findLowest, calculateAverage } = require('../src/numberProcessor');

describe('Number Processor Functions', () => {
  
  describe('calculateSum', () => {
    test('calculates sum of positive numbers', () => {
      expect(calculateSum([1, 2, 3, 4, 5])).toBe(15);
    });
    
    test('calculates sum with negative numbers', () => {
      expect(calculateSum([1, -2, 3, -4, 5])).toBe(3);
    });
    
    test('calculates sum with decimals', () => {
      expect(calculateSum([1.5, 2.5, 3.0])).toBe(7.0);
    });
    
    test('handles single number', () => {
      expect(calculateSum([42])).toBe(42);
    });
    
    test('handles empty array', () => {
      expect(calculateSum([])).toBe(0);
    });
    
    test('handles null or undefined', () => {
      expect(calculateSum(null)).toBe(0);
      expect(calculateSum(undefined)).toBe(0);
    });
    
    test('handles array with zeros', () => {
      expect(calculateSum([0, 0, 0])).toBe(0);
    });
  });

  describe('findHighest', () => {
    test('finds highest number in array', () => {
      expect(findHighest([1, 5, 3, 9, 2])).toBe(9);
    });
    
    test('finds highest with negative numbers', () => {
      expect(findHighest([-5, -2, -10, -1])).toBe(-1);
    });
    
    test('finds highest with decimals', () => {
      expect(findHighest([1.5, 2.7, 1.9])).toBe(2.7);
    });
    
    test('handles single number', () => {
      expect(findHighest([42])).toBe(42);
    });
    
    test('handles all same numbers', () => {
      expect(findHighest([5, 5, 5, 5])).toBe(5);
    });
    
    test('handles empty array', () => {
      expect(findHighest([])).toBeNull();
    });
    
    test('handles null or undefined', () => {
      expect(findHighest(null)).toBeNull();
      expect(findHighest(undefined)).toBeNull();
    });
  });

  describe('findLowest', () => {
    test('finds lowest number in array', () => {
      expect(findLowest([1, 5, 3, 9, 2])).toBe(1);
    });
    
    test('finds lowest with negative numbers', () => {
      expect(findLowest([-5, -2, -10, -1])).toBe(-10);
    });
    
    test('finds lowest with decimals', () => {
      expect(findLowest([1.5, 2.7, 1.9])).toBe(1.5);
    });
    
    test('handles single number', () => {
      expect(findLowest([42])).toBe(42);
    });
    
    test('handles all same numbers', () => {
      expect(findLowest([5, 5, 5, 5])).toBe(5);
    });
    
    test('handles empty array', () => {
      expect(findLowest([])).toBeNull();
    });
    
    test('handles null or undefined', () => {
      expect(findLowest(null)).toBeNull();
      expect(findLowest(undefined)).toBeNull();
    });
  });

  describe('calculateAverage', () => {
    test('calculates average of positive numbers', () => {
      expect(calculateAverage([2, 4, 6, 8, 10])).toBe(6);
    });
    
    test('calculates average with negative numbers', () => {
      expect(calculateAverage([1, -1, 2, -2])).toBe(0);
    });
    
    test('calculates average with decimals', () => {
      expect(calculateAverage([1.5, 2.5, 3.0])).toBeCloseTo(2.333, 2);
    });
    
    test('handles single number', () => {
      expect(calculateAverage([42])).toBe(42);
    });
    
    test('handles empty array', () => {
      expect(calculateAverage([])).toBe(0);
    });
    
    test('handles null or undefined', () => {
      expect(calculateAverage(null)).toBe(0);
      expect(calculateAverage(undefined)).toBe(0);
    });
    
    test('calculates correct average for larger dataset', () => {
      expect(calculateAverage([10, 20, 30, 40, 50])).toBe(30);
    });
  });
});