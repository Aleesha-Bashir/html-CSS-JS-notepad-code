console.log("form.js loaded");

const form = document.getElementById('addContactForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const phone = form.phone.value.trim();

  if (name.length < 4 || name.length > 15) {
    alert("Name must be between 4 and 15 characters.");
    return;
  }

  // Generate initials (first letters of each word, uppercase)
  const initials = name.split(' ').map(w => w[0].toUpperCase()).join('');

  // Choose a random color from the available set
  const colors = ['brown','green','orange','pink','purple','aqua','red','blue','violet'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  // Get current contacts or empty array
  const contacts = JSON.parse(localStorage.getItem('myContacts')) || [];

  // Add new contact
  contacts.push({ name, phone, initials, color });

  // Save back to localStorage
  localStorage.setItem('myContacts', JSON.stringify(contacts));

  // Redirect back to contacts page
  window.location.href = 'contacts.html';
});
