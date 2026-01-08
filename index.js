// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

function reverseStr(str) {
  return str.split("").reverse().join("")
}
let result = reverseStr("hello")
console.log(result);

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

function allVowels(v) {
  let count = 0;
  const vowels = "aeiouAEIOU";

  for (let char of v) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
let result2 = allVowels("programming");

console.log(result2);

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

function palindrome(name) {
  let changeName = name.split("").reverse().join("");;

  if (changeName === name) {

    return true
  } else {
    return false
  }
}

let result3 = palindrome("ony");
console.log(result3);


// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

function MaximumNumber (num){

  return Math.max(...num)

}
let result4 = MaximumNumber([4,5,10,34])
console.log(result4);

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

function removeDuplicates(dup) {

    return [...new Set(dup)];
}
let result5 = removeDuplicates([1, 2, 2, 3, 4, 4, 5]);
console.log(result5); 


// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

function sumArray(numbers) {
  let sum = 0; 

  for (let num of numbers) {
    sum = sum + num;
  }

  return sum; 
}

let result6 = sumArray([1, 2, 3, 4]);
console.log(result6); 


// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

function findEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); 


// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

function capitalizeWords(str) {

  let words = str.split(' ');
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(' ');
}

let result8 = capitalizeWords("hello world");
console.log(result8); 

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

function findFactorial(num) {

  if (num === 0 || num === 1) {
    return 1;
  }
  let result = 1; 

  for (let i = 1; i <= num; i++) {
    result = result * i;
  }
  return result;
}
let result9 = findFactorial(5);
console.log(result9); 


// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

function pingPongChallenge() {
  for (let i = 1; i <= 20; i++) {
    
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } 
    else if (i % 3 === 0) {
      console.log("Ping");
    } 
    else if (i % 5 === 0) {
      console.log("Pong");
    } 
    else {
      console.log(i);
    }
    
  }
}

pingPongChallenge();