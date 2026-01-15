const titleInput = document.getElementById("title");
const textInput = document.getElementById("text");
const addBtn = document.getElementById("addBtn");
const postsDiv = document.getElementById("posts");

addBtn.addEventListener("click", () => {
  const title = titleInput.value;
  const text = textInput.value;

  if (title === "" || text === "") {
    alert("Maydonlarni to‘ldir!");
    return;
  }

  const post = document.createElement("div");
  post.className = "post";

  post.innerHTML = `
    <h3>${title}</h3>
    <p>${text}</p>
    <div class="actions">
      <button onclick="this.closest('.post').remove()">🗑 O‘chirish</button>
    </div>
  `;

  postsDiv.prepend(post);

  titleInput.value = "";
  textInput.value = "";
});
 