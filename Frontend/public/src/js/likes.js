const id = new URLSearchParams(window.location.search).get('id');

document.getElementById('likeBtn').onclick = () => {
  fetch(`${API_URL}/likes`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ articleId: id })
  })
  .then(res => res.json())
  .then(data => {
    document.getElementById('likes').innerText = `❤️ ${data.likes} likes`;
  });
};
