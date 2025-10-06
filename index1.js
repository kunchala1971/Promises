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
async function showUserData() {
  try {
    const user = await getUserData(3);
    console.log("User is Found:", user);
  } catch (error) {
    console.log("Exception Raised",error);
  } finally {
    console.log("Operation completed");
  }
}
showUserData();