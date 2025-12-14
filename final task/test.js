const output = document.querySelector("#output");
const form = document.querySelector("form");

const renderUsers = (users) => {
  output.textContent = "";

  users.forEach((user) => {
    const p = document.createElement("p");
    p.textContent = `${user.name} - ${user.password}`;
    p.setAttribute("id", user.id);

    p.addEventListener("click", (event) => {
      console.log(event.target.id);
      deleteUser(event.target.id);
    });

    output.append(p);
  });
};

const fetchResult = (url) => {
  fetch(url)
    .then((response) => {
      return new Promise((resolve, reject) => {
        if (response.ok) {
          resolve(response.json());
        } else {
          reject("error");
        }
      });
    })
    .then((data) => {
      console.log(data.data);
      renderUsers(data.data);
    })
    .catch((error) => {
      if (error) {
        alert("Something went wrong!");
      }
    });
};

fetchResult("https://testapi.io/api/Gytisj/resource/todo");

const addUser = (userName, userPassword) => {
  fetch("https://testapi.io/api/Gytisj/resource/todo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: userName,
      password: userPassword,
    }),
  }).then(() => {
    fetchResult("https://testapi.io/api/Gytisj/resource/todo");
  });
};

const updateUser = (userName, userPassword, id) => {
  fetch(`https://testapi.io/api/Gytisj/resource/todo/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: userName,
      password: userPassword,
    }),
  });
};

const deleteUser = (id) => {
  fetch(`https://testapi.io/api/Gytisj/resource/todo/${id}`, {
    method: "DELETE",
  }).then(() => {
    fetchResult("https://testapi.io/api/Gytisj/resource/todo");
  });
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const elements = event.target.elements;
  const name = elements.name.value;
  const password = elements.password.value;

  if (name && password) {
    addUser(name, password);
  }
});
