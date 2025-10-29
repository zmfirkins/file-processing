const fs = require('fs');

// sum of numbers
function calculateSum(numbers) {
  if (!numbers || numbers.length === 0) return 0;
  return numbers.reduce((sum, num) => sum + num, 0);
}

// highest number
function findHighest(numbers) {
  if (!numbers || numbers.length === 0) return null;
  return Math.max(...numbers);
}

// lowest number
function findLowest(numbers) {
  if (!numbers || numbers.length === 0) return null;
  return Math.min(...numbers);
}

// average
function calculateAverage(numbers) {
  if (!numbers || numbers.length === 0) return 0;
  const sum = calculateSum(numbers);
  return sum / numbers.length;
}


function processNumberFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const numbers = content
      .split('\n')
      .filter(line => line.trim() !== '')
      .map(line => parseFloat(line.trim()))
      .filter(num => !isNaN(num));
    
    const sum = calculateSum(numbers);
    const highest = findHighest(numbers);
    const lowest = findLowest(numbers);
    const average = calculateAverage(numbers);
    
    return {
      sum,
      highest,
      lowest,
      average,
      count: numbers.length
    };
  } catch (error) {
    console.error(`Error reading file: ${error.message}`);
    return null;
  }
}


if (require.main === module) {
  console.log('Processing sample-numbers.txt:');
  const result = processNumberFile('./data/sample-numbers.txt');
  if (result) {
    console.log(`Sum: ${result.sum}`);
    console.log(`Highest: ${result.highest}`);
    console.log(`Lowest: ${result.lowest}`);
    console.log(`Average: ${result.average}`);
    console.log(`Count: ${result.count}`);
  }
}


module.exports = {
  calculateSum,
  findHighest,
  findLowest,
  calculateAverage,
  processNumberFile
};