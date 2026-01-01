const articleId = new URLSearchParams(window.location.search).get('id');

function loadComments() {
  fetch(`${API_URL}/comments/${articleId}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById('comments').innerHTML = data.map(c =>
        `<p><strong>${c.author}</strong> : ${c.message}</p>`
      ).join('');
    });
}

loadComments();

document.getElementById('send').onclick = () => {
  fetch(`${API_URL}/comments`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      articleId,
      author: document.getElementById('author').value,
      message: document.getElementById('message').value
    })
  }).then(loadComments);
};
