fetch(`${API_URL}/articles`)
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('articles');
    data.forEach(article => {
      container.innerHTML += `
        <div class="card" style="margin-bottom:20px">
          <h2>${article.title}</h2>
          <p>${article.content.substring(0, 150)}...</p>
          <a href="article.html?id=${article._id}" class="btn">Lire</a>
        </div>
      `;
    });
  });
