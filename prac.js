// function greet(name, age) {
//   return "안녕하세요, " + name + "님! 나이는 " + age + "살이시네요.";
// }


// const greet = (name,age) => {
//     return "안녕하세요" + name + "님! 나이는" + age + "살이시네요.";
// }

// console.log(greet("마라소너",22))

// const movie = {
//   title: "인셉션",
//   year: 2010
// };

// const {title, year, gerne = "액션"} = movie;
// console.log(title)
// console.log(year)
// console.log(gerne)

const user = {
  name: "김코딩",
  age: 30,
  city: "서울"
};

// 여기에 작성해보세요!
const updatedUser = { 
    ...user, 
    age: 31,
    isVIP: true
};

console.log(updatedUser);