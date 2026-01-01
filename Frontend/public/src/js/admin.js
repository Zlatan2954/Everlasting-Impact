const token = localStorage.getItem('token');
if (!token) window.location.href = 'login.html';

function logout() {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
}

const quill = new Quill('#editor', { theme: 'snow' });

function createArticle() {
  fetch(`${API_URL}/articles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({
      title: document.getElementById('title').value,
      content: quill.root.innerHTML
    })
  }).then(loadArticles);
}


function loadArticles() {
  fetch(`${API_URL}/articles`)
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById('articles');
      container.innerHTML = '';
      data.forEach(a => {
        container.innerHTML += `
          <div class="card" style="margin-bottom:10px">
            <h4>${a.title}</h4>
            <button class="btn" onclick="deleteArticle('${a._id}')">Supprimer</button>
          </div>
        `;
      });
    });
}

function deleteArticle(id) {
  fetch(`${API_URL}/articles/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': 'Bearer ' + token }
  }).then(loadArticles);
}

loadArticles();
