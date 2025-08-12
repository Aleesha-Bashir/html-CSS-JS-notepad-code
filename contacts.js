console.log("contacts.js loaded");
// Predefined contacts if none in localStorage
const defaultContacts = [
  { initials: 'AA', name: 'Alex Anderson', phone: '123-456-7890', color: 'brown' },
  { initials: 'JC', name: 'Jenny Chen', phone: '234-567-8901', color: 'green' },
  { initials: 'RD', name: 'Robert Davis', phone: '345-678-9012', color: 'orange' },
  { initials: 'EH', name: 'Emily Harris', phone: '456-789-0123', color: 'pink' },
  { initials: 'ML', name: 'Mark Lee', phone: '567-890-1234', color: 'purple' },
  { initials: 'SM', name: 'Sarah Miller', phone: '678-901-2345', color: 'aqua' },
  { initials: 'NK', name: 'Nina Khan', phone: '789-012-3456', color: 'red' },
  { initials: 'OM', name: 'Omar Malik', phone: '890-123-4567', color: 'blue' },
  { initials: 'TL', name: 'Tariq Latif', phone: '901-234-5678', color: 'violet' },
];

// Get contacts from localStorage or use default
let contacts = JSON.parse(localStorage.getItem("myContacts")) || defaultContacts;

const container = document.getElementById("contactsContainer");

function createContactCard(contact) {
  const grid = document.createElement('div');
  grid.className = 'grid';

  const card = document.createElement('div');
  card.className = `card ${contact.color}`;
  card.innerText = contact.initials;

  const name = document.createElement('h3');
  name.innerText = contact.name;

  const phone = document.createElement('p');
  phone.innerText = contact.phone;

  grid.appendChild(card);
  grid.appendChild(name);
  grid.appendChild(phone);

  return grid;
}

// Render all contacts
function renderContacts() {
  container.innerHTML = '';
  contacts.forEach(contact => {
    const cardElement = createContactCard(contact);
    container.appendChild(cardElement);
  });
}

// Initial render
renderContacts();

// Button to go to add-contact page
document.getElementById('addBtn').addEventListener('click', () => {
  window.location.href = 'add contact.html';
});
