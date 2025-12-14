document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const btn = document.getElementById("submitBtn");
  const urlInput = document.getElementById("url");
  const descInput = document.getElementById("description");

  // Feedback element appended to the form
  const feedback = document.createElement("div");
  feedback.id = "submissionFeedback";
  feedback.style.marginTop = "12px";
  form.appendChild(feedback);

  if (!form || !btn) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let urlInput = document.getElementById("url").value;
    let descInput = document.getElementById("description").value;

    fetch("https://testapi.io/api/6ignas-cyber/resource/todo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        APIpictureURL: urlInput,
        APIpictureDescription: descInput,
      }),
    }).then(() => {
      window.location.href = "mainPage.html";
    });
  });
});
