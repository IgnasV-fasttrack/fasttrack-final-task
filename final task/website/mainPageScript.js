const shownImage = {
  picture: "pictureURL",
  description: "pictureDescription",
};

fetch("https://testapi.io/api/6ignas-cyber/resource/todo")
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
    const images = data.data;
    images.forEach((img) => {
      let imgElement = document.createElement("img");
      const imageContainer = document.getElementsByClassName("imageDiv")[0];
      imageContainer.appendChild(imgElement);
      imgElement.src = `${img.APIpictureURL}`;
      imgElement.alt = `${img.APIpictureDescription}`;
    });
  });

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("submitBtn");
  if (!btn) return;

  btn.addEventListener("click", (e) => {
    window.location.href = "submissionPage.html";
    setTimeout(() => {}, 1000);
  });
});
