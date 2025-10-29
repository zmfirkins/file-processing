const fs = require('fs');

// number of words
function countWords(text) {
  if (!text || text.trim().length === 0) return 0;
  return text.trim().split(/\s+/).length;
}

// longest word
function findLongestWord(text) {
  if (!text || text.trim().length === 0) return '';
  const words = text.trim().split(/\s+/);
  return words.reduce((longest, current) => 
    current.length > longest.length ? current : longest
  , '');
}

//count lines
function countLines(text) {
  if (!text) return 0;
  if (text.trim().length === 0) return 0;
  return text.split('\n').length;
}

//  analyze text file
function analyzeTextFile(filePath) {
  try {
    const text = fs.readFileSync(filePath, 'utf8');
    
    const wordCount = countWords(text);
    const longestWord = findLongestWord(text);
    const lineCount = countLines(text);
    
    return {
      wordCount,
      longestWord,
      lineCount
    };
  } catch (error) {
    console.error(`Error reading file: ${error.message}`);
    return null;
  }
}


if (require.main === module) {
  console.log('Analyzing quotes.txt:');
  const quotesResult = analyzeTextFile('./data/quotes.txt');
  if (quotesResult) {
    console.log(`Word Count: ${quotesResult.wordCount}`);
    console.log(`Longest Word: ${quotesResult.longestWord}`);
    console.log(`Line Count: ${quotesResult.lineCount}`);
  }
  
  console.log('\nAnalyzing sample-text.txt:');
  const sampleResult = analyzeTextFile('./data/sample-text.txt');
  if (sampleResult) {
    console.log(`Word Count: ${sampleResult.wordCount}`);
    console.log(`Longest Word: ${sampleResult.longestWord}`);
    console.log(`Line Count: ${sampleResult.lineCount}`);
  }
}


module.exports = {
  countWords,
  findLongestWord,
  countLines,
  analyzeTextFile
};