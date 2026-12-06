// daily-posts.js
// This script fetches daily_posts.json and populates the grid.
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('daily-post-grid');
  if (!grid) return;
  fetch('data/daily_posts.json')
    .then(res => res.json())
    .then(posts => {
      posts.forEach(post => {
        const cell = document.createElement('div');
        cell.className = 'flex items-center justify-center h-24 bg-red-500/15 border border-red-500/30 rounded-lg';
        cell.textContent = post.title || 'Post';
        grid.appendChild(cell);
      });
    })
    .catch(err => console.error('Failed to load daily posts:', err));
});
