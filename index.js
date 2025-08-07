// console.log("Apna college");
// fullName = "Ahmed fida";
// console.log(fullName);

const profile = {
  name: "Ahmed Fida",
  posts: 20,
  followers: 1000,
  following: 20,
  bio: "I am good",
};

for (let key in profile) {
  console.log("Key = ", key, "Value = ", profile[key]);
}

// console.log(profile.name, profile.bio, profile["following"]);

// let a = 5;
// let b = 2;
// let c = a + b;
// console.log("a + b = ", c);

// let score = Number(prompt("Enter your marks: "));

// if (score >= 80 && score <= 100) {
//   console.log("Grade A");
// } else if (score >= 70 && score < 80) {
//   console.log("Grade B");
// } else if (score >= 60 && score < 70) {
//   console.log("Grade C");
// } else if (score >= 50 && score < 60) {
//   console.log("Grade D");
// } else if (score >= 0 && score < 50) {
//   console.log("Grade F");
// } else {
//   console.log("you entered wrong number");
// }

// let str = "ApnaCollege";

// for (let i of str) {
//   console.log("i =  ", i);
// }

// for (let i = 0; i <= 100; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

let guessNum = 25;
let num;
do {
  num = Number(prompt("Enter any number: "));
} while (num !== guessNum);

console.log("You guessed it right!");
