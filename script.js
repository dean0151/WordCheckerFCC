// Counts vowels by checking each character against a known list
function getVowelCount(sentence) {
  const vowels = "aeiou"; // source of truth for what counts as a vowel
  let count = 0; // running total

  // loop through every character (lowercased to avoid case issues)
  for (const char of sentence.toLowerCase()) {
    if (vowels.includes(char)) { // check if char exists in vowels string
      count++; // found one → increment
    }
  }
  return count; // final result
}

const vowelCount = getVowelCount("Apples are tasty fruits");
console.log(`Vowel Count: ${vowelCount}`);


// Counts consonants using same pattern as vowels
function getConsonantCount(sentence) {
  const consonants = "bcdfghjklmnpqrstvwxyz"; // all non-vowel letters
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (consonants.includes(char)) { // only count letters in this set
      count++;
    }
  }
  return count;
}

const consonantCount = getConsonantCount("Coding is fun");
console.log(`Consonant Count: ${consonantCount}`);


// Counts punctuation by checking against a defined set
function getPunctuationCount(sentence) {
  const punctuations = ".,!?;:-()[]{}\"'"; // characters we consider punctuation
  let count = 0;

  // no need to lowercase → punctuation isn't case-sensitive
  for (const char of sentence) {
    if (punctuations.includes(char)) {
      count++;
    }
  }
  return count;
}

const punctuationCount = getPunctuationCount("WHAT?!?!?!?!?");
console.log(`Punctuation Count: ${punctuationCount}`);


// Counts words by detecting when a new word STARTS
function getWordCount(sentence) {
  let count = 0;       // number of words found
  let prevChar = "";   // tracks previous character to detect boundaries

  for (const char of sentence.toLowerCase()) {

    // A word starts when:
    // 1. current char is a letter
    // 2. previous char is NOT part of a word
    //    (not a letter, apostrophe, or hyphen)
    if (
      char >= "a" && char <= "z" &&
      !(prevChar >= "a" && prevChar <= "z" || prevChar === "'" || prevChar === "-")
    ) {
      count++; // new word detected 
    }

    // always update previous character AFTER checks
    prevChar = char;
  }

  return count;
}

const wordCount = getWordCount("Hello everyone, it's me, Bobby");
console.log(`Word Count: ${wordCount}`);