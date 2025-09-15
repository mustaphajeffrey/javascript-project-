// ========== String Manipulation Functions ==========

// Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => {
      if (word.length === 0) return "";
      return word[0].toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}


// ========== Array Functions ==========

// Find Maximum
function findMaximum(arr) {
  if (arr.length === 0) return undefined;
  return Math.max(...arr);
}

// Find Minimum
function findMinimum(arr) {
  if (arr.length === 0) return undefined;
  return Math.min(...arr);
}

// Sum of Array
function sumOfArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

// Filter Array (example condition passed in)
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}


// ========== Mathematical Functions ==========

// Factorial (recursive version)
function factorial(n) {
  if (n < 0) return undefined;      // undefined for negative numbers
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Prime Number Check
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

// Fibonacci Sequence up to N terms
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const seq = [0, 1];
  while (seq.length < n) {
    const len = seq.length;
    seq.push(seq[len - 1] + seq[len - 2]);
  }
  return seq;
}


             
