fetch("https://jsonplaceholder.typicode.com/users/1999")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network Response was Not Ok");
    }
    return response.json();
  })
  .then((user) => {
    console.log("User Data is ", user);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => console.log("Operation Completed"));
