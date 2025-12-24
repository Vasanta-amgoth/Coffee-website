document.querySelectorAll('.comment-form').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
  
      const name = this.querySelector('input').value;
      const commentText = this.querySelector('textarea').value;
      const commentSection = this.nextElementSibling;
  
      const comment = document.createElement('p');
      comment.innerHTML = `<strong>${name}</strong>: ${commentText}`;
      commentSection.appendChild(comment);
  
      this.reset();
    });
  });
  