// const promise1=Promise.resolve("Success");
// promise1.then((msg)=>console.log(msg))

// const promise2=Promise.reject("Something Going Wrong");
// promise2.catch((err)=>console.log(err))

//Promise All
// const promise1 = Promise.resolve("First Promise is Completed");
// //const promise1 = Promise.reject("First Promise is Rejected");
// const promise2 = new Promise((resolve) =>
//   setTimeout(() => resolve("Call The Resolve Method after certain time"), 1000)
// );
// const promise3 = Promise.resolve("Third Promise is Completed");
// Promise.all([promise1, promise2, promise3])
//   .then((values) => console.log("All Resolved", values))
//   .catch((error) => console.log("Error:", error));

//Promise.allSettled
// const promise1 = Promise.resolve("Success");
// const promise2 = Promise.reject("Failed");
// Promise.allSettled([promise1, promise2]).then((result) => console.log(result));

//Race
// const promise1 = new Promise((resolve) =>
//   setTimeout(() => resolve("Ramu"), 5000))
// const promise2 = new Promise((resolve) =>
//   setTimeout(() => resolve("Krishna"), 2000))
// Promise.race([promise1,promise2]).then(result=>console.log("Winner is :",result))

//Promise Any
const promise1 = Promise.resolve("First Promise is Completed");
//const promise1 = Promise.reject("First Promise is Rejected");
const promise2 = new Promise((resolve) =>
  setTimeout(() => resolve("Second Promise"), 1000)
);
const promise3 = Promise.reject("Rejected Promise");
Promise.any([promise1, promise2, promise3])
  .then((values) => console.log("All Resolved", values))
  .catch((error) => console.log("Error:", error));


