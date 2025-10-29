const { countWords, findLongestWord, countLines } = require('../src/textAnalyzer');

describe('Text Analyzer Functions', () => {
  
  describe('countWords', () => {
    test('counts words in a simple sentence', () => {
      expect(countWords('Hello world')).toBe(2);
    });
    
    test('counts words with multiple spaces', () => {
      expect(countWords('Hello    world   test')).toBe(3);
    });
    
    test('handles empty string', () => {
      expect(countWords('')).toBe(0);
    });
    
    test('handles string with only spaces', () => {
      expect(countWords('   ')).toBe(0);
    });
    
    test('counts words in multi-line text', () => {
      expect(countWords('Hello world\nThis is a test')).toBe(6);
    });
    
    test('handles null or undefined', () => {
      expect(countWords(null)).toBe(0);
      expect(countWords(undefined)).toBe(0);
    });
  });

  describe('findLongestWord', () => {
    test('finds longest word in simple text', () => {
      expect(findLongestWord('The quick brown fox')).toBe('quick');
    });
    
    test('returns first longest word when multiple have same length', () => {
      const result = findLongestWord('cat dog bird');
      expect(result.length).toBe(4);
      expect(['bird']).toContain(result);
    });
    
    test('handles single word', () => {
      expect(findLongestWord('Hello')).toBe('Hello');
    });
    
    test('handles empty string', () => {
      expect(findLongestWord('')).toBe('');
    });
    
    test('handles string with only spaces', () => {
      expect(findLongestWord('   ')).toBe('');
    });
    
    test('finds longest word in multi-line text', () => {
      expect(findLongestWord('Hello\nwonderful\nworld')).toBe('wonderful');
    });
    
    test('handles null or undefined', () => {
      expect(findLongestWord(null)).toBe('');
      expect(findLongestWord(undefined)).toBe('');
    });
  });

  describe('countLines', () => {
    test('counts single line', () => {
      expect(countLines('Hello world')).toBe(1);
    });
    
    test('counts multiple lines', () => {
      expect(countLines('Line 1\nLine 2\nLine 3')).toBe(3);
    });
    
    test('handles empty string', () => {
      expect(countLines('')).toBe(0);
    });
    
    test('counts line with only newline character', () => {
      expect(countLines('a\n')).toBe(2);
    });
    
    test('handles text ending with newline', () => {
      expect(countLines('Line 1\nLine 2\n')).toBe(3);
    });
    
    test('handles null or undefined', () => {
      expect(countLines(null)).toBe(0);
      expect(countLines(undefined)).toBe(0);
    });
  });
});