const blogList = document.getElementById("blog-list");
const loadingText = document.getElementById("loading");
const errorText = document.getElementById("error");

const API_URL = "https://dev.to/api/articles?per-page=12";

async function fetchArticles() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch articles");
    }

    const articles = await response.json();
    loadingText.classList.add("hidden");

    articles.forEach(article => {
      const card = document.createElement("div");
      card.className = "blog-card";

      
      const shortDate = new Date(article.published_at)
        .toLocaleDateString("en-US", {
          month: "short",
          day: "numeric"
        });

      
      const fullDate = new Date(article.published_at)
        .toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric"
        });

           card.innerHTML = `
        ${article.cover_image ? 
          `<img src="${article.cover_image}" class="cover-image">`
          : ""
        }

        <div class="card-body">

          <div class="author-top">
            <img src="${article.user.profile_image_90}">
            <div>
              <p class="author-name">${article.user.name}</p>
              <p class="small-date">${shortDate}</p>
            </div>
          </div>

          <div class="blog-tags">
            ${article.tag_list.slice(0,4).map(tag => `#${tag}`).join(" ")}
          </div>

          <h3 class="blog-title">${article.title}</h3>

          <hr>

          <div class="card-bottom">
            <div class="bottom-left">
              <img src="${article.user.profile_image_90}">
              <div>
                <p class="author-name">${article.user.name}</p>
                <p class="bottom-meta">
                  ${fullDate} • ${article.reading_time_minutes} min read
                </p>
              </div>
            </div>

            <div class="reaction-count">
              ${article.public_reactions_count}
            </div>
          </div>

        </div>
      `;

      blogList.appendChild(card);
    });

  } catch (error) {
    loadingText.classList.add("hidden");
    errorText.classList.remove("hidden");
    console.error(error);
  }
}


fetchArticles();