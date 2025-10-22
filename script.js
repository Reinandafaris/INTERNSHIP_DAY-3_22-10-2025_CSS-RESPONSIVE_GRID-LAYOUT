document.addEventListener("DOMContentLoaded", function () {
  const postContent =
    "Lorem Ipsum Dolor Sit Amet, mea te verear signiferumque, per illum labores ne. Blandit omnesque scripserit pri ex, et pri dicant eirmod deserunt. Aeque perpetua ea nec. Sit erant patrioque delicatissimi ut. Et sea quem sint, nam in minim voluptatibus. Etiam placerat eam in.";

  const postsData = [
    { id: 1, url: "#" },
    { id: 2, url: "#" },
    { id: 3, url: "#" },
    { id: 4, url: "#" },
    { id: 5, url: "#" },
    { id: 6, url: "#" },
    { id: 7, url: "#" },
    { id: 8, url: "#" },
    { id: 9, url: "#" },
    { id: 10, url: "#" },
  ];

  const articleListContainer =
    document.getElementById("article-list");

  const articlesHTML = postsData
    .map((post) => {
      return `
            <article>
                <a href="${post.url}"><h3>Lorem Post ${post.id}</h3></a>
                <p>${postContent}</p>
            </article>
        `;
    })
    .join("");

  if (articleListContainer) {
    articleListContainer.innerHTML = articlesHTML;
  } else {
    console.error("Error: Elemen #article-list tidak ditemukan.");
  }
});
