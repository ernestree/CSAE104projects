
const statusEl = document.querySelector("#status");
const postsEl = document.querySelector("#posts");
const searchEl = document.querySelector("#search");

let allPosts = [];


function render(posts) {
  postsEl.innerHTML = "";

  posts.slice(0, 10).forEach((post) => {
    const card = document.createElement("div");
    card.className = "post-card";

    card.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
    `;

    postsEl.appendChild(card);
  });
}


async function loadPosts() {
  statusEl.textContent = "Loading...";

  try {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    if (!res.ok) {
      throw new Error("Failed to load posts.");
    }

    allPosts = await res.json();

    statusEl.textContent = "";
    render(allPosts);

    console.log("Posts loaded:", allPosts.length);
  } catch (err) {
    statusEl.textContent =
      "Sorry, something went wrong. Please try again.";

    console.error(err);
  }
}

searchEl.addEventListener("input", () => {
  const keyword = searchEl.value.toLowerCase();

  const filteredPosts = allPosts.filter((post) =>
    post.title.toLowerCase().includes(keyword)
  );

  render(filteredPosts);
});

loadPosts();

