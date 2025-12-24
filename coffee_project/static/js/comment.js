// Handle the comment form submission
document.querySelector('.comment-form').addEventListener('submit', function(e) {
    e.preventDefault();
  
    // Get the values from the input fields
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const commentText = document.getElementById('comment').value.trim();
  
    // Check if all fields are filled
    if (name && email && commentText) {
      // Find the section where previous comments are displayed
      const commentSection = document.getElementById('comment-section');
  
      // Create a new div for the new comment
      const comment = document.createElement('div');
      comment.classList.add('comment');
  
      // Populate the comment with user data
      comment.innerHTML = `
        <p class="name">${name} (${email})</p>
        <p class="text">${commentText}</p>
      `;
  
      // Append the new comment to the comment section
      commentSection.appendChild(comment);
  
      // Clear the form after submission
      this.reset();
    } else {
      alert("Please fill out all fields before submitting your comment.");
    }
  });
  