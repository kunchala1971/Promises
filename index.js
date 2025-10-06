function getUserData(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = {
        1: { name: "john", age: 30 },
        2: { name: "Michel", age: 32 },
      };
      if (users[id]) {
        resolve(users[id]);
      } else {
        reject("User Not Existed!");
      }
    }, 2000);
  });
}

getUserData(2).then((user) => {
  console.log(user);
  return new Promise((resolve) => {
    setTimeout(() => resolve("User Data is Fetched."), 1000);
  }).then((message)=>{
    console.log(message);
  }).catch((error)=>{
    console.log("Error:",error)
  }).finally(()=>{
    console.log("Operation is completed");
  });
});
