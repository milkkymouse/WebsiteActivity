document.getElementById('userForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent the form from refreshing the page
  
  // Get the input values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const bio = document.getElementById('bio').value;
  
  // Display the input values
  document.getElementById('displayName').textContent = name;
  document.getElementById('displayEmail').textContent = email;
  document.getElementById('displayBio').textContent = bio;
  
  // Clear the form
  this.reset();
});