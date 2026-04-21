// Admin Panel JavaScript

// Section switching
function switchSection(sectionName, event) {
    if (event) event.preventDefault();

    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.add('hidden');
    });

    // Remove active class from all sidebar links
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionName).classList.remove('hidden');

    // Add active class to clicked link
    event.target.classList.add('active');
}

// Schedules Management
function showAddScheduleForm() {
    document.getElementById('addScheduleForm').style.display = 'block';
}

function hideAddScheduleForm() {
    document.getElementById('addScheduleForm').style.display = 'none';
    document.getElementById('addScheduleForm').reset();
}

function addSchedule(event) {
    event.preventDefault();

    const route = document.getElementById('newRoute').value;
    const departure = document.getElementById('newDeparture').value;
    const arrival = document.getElementById('newArrival').value;
    const platform = document.getElementById('newPlatform').value;
    const driver = document.getElementById('newDriver').value;

    // Convert times to 12-hour format
    const depTime = formatTime12Hour(departure);
    const arrTime = formatTime12Hour(arrival);

    // Get route name
    const routeSelect = document.getElementById('newRoute');
    const routeName = routeSelect.options[routeSelect.selectedIndex].text.split(' - ')[1];

    const tableBody = document.getElementById('schedulesTableBody');
    const newRow = document.createElement('tr');

    newRow.innerHTML = `
        <td><span class="route-badge">${route}</span></td>
        <td>${depTime}</td>
        <td>${arrTime}</td>
        <td>${platform}</td>
        <td>${driver}</td>
        <td><span class="status-badge status-on-time">On Time</span></td>
        <td>
            <button class="btn-action edit" onclick="editSchedule(${Date.now()})">Edit</button>
            <button class="btn-action delete" onclick="deleteSchedule(${Date.now()})">Delete</button>
        </td>
    `;

    tableBody.appendChild(newRow);
    hideAddScheduleForm();

    // Show success message
    alert('Schedule added successfully!');
}

function editSchedule(id) {
    alert('Edit functionality would open a modal/form to edit this schedule. ID: ' + id);
}

function deleteSchedule(id) {
    if (confirm('Are you sure you want to delete this schedule?')) {
        // In a real app, this would remove from database
        alert('Schedule deleted (simulated). ID: ' + id);
    }
}

// Fares Management
function saveFares() {
    // In a real app, this would save to database
    const fares = {
        single: document.getElementById('fareSingle').value,
        day: document.getElementById('fareDay').value,
        weekly: document.getElementById('fareWeekly').value,
        monthly: document.getElementById('fareMonthly').value,
        student: document.getElementById('fareStudent').value,
        senior: document.getElementById('fareSenior').value
    };

    console.log('Fares saved:', fares);
    alert('Fares updated successfully!');
}

// Terminals Management
function editPlatform(platform) {
    alert('Edit platform: ' + platform + ' (would open edit form)');
}

// Routes Management
function showAddRouteForm() {
    alert('Add Route form would open here');
}

function editRoute(route) {
    alert('Edit route: ' + route + ' (would open edit form)');
}

// Users Management
function showAddUserForm() {
    alert('Add User form would open here');
}

function editUser(id) {
    alert('Edit user ID: ' + id + ' (would open edit form)');
}

function deleteUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        alert('User deleted (simulated). ID: ' + id);
    }
}

// Utility functions
function formatTime12Hour(time24) {
    const [hours, minutes] = time24.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Set initial active section
    switchSection('schedules');
});