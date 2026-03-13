/* ── Warm-Up Data ── */
const roster = [
    {name: "Amara Johnson", gpa: 3.8},
    {name: "Devon Carter", gpa: 3.2},
    {name: "Sofia Reyes", gpa: 3.9},
    {name: "Marcus Lee", gpa: 2.7},
    {name: "Priya Patel", gpa: 4.0},
    {name: "Tyler Brooks", gpa: 3.5},
    {name: "Leila Hassan", gpa: 3.6},
    {name: "Caleb Wright", gpa: 2.9}
];

// ── TODO 1 ──────────────────────────────────────
// Select #warmup-btn and add a 'click' listener.
// Use .filter() to find students with gpa >= 3.5.
// Update #warmup-result with the count.
// Example: "4 students with GPA ≥ 3.5"
// ────────────────────────────────────────────────
const warmup = document.querySelector("#warmup-btn");
const warmupResult = document.querySelector("#warmup-result");

warmup.addEventListener("click", () => {
    const highAchievers = roster.filter(student => student.gpa > 3.5);
    const count = highAchievers.length;
    warmupResult.textContent = `${count} students with GPA > 3.5`;
});


// ── TODO 2 ──────────────────────────────────────
// Select #warmup-search and add an 'input' listener.
// Filter roster where name.toLowerCase().includes(term).
// Show: "X students match '[term]'"
// ────────────────────────────────────────────────
const searchInput = document.querySelector('#warmup-search');

searchInput.addEventListener('input', (event) => {
    const term = e.target.value.toLowerCase();

    const matches = roster.filter(student =>
        student.name.toLowerCase().includes(term)
    );
    console.log(`${matches.length} students match ${term}`);
    
});


// ── TODO 3 ──────────────────────────────────────
// In comments below, write the two key differences
// between JSON and a JS object literal:
//   1. JSON requires double quotes around all keys and string values, while JS objects allow unquoted keys and single quotes.
//   2. JSON cannot contain functions or undefined values; it only holds data, whereas JS objects can store methods and executable code.
// ────────────────────────────────────────────────



// ── TODO 4 ──────────────────────────────────────
// Refer to the filled-in blanks in your notes above.
// The completed syntax should be:
//   fetch("url")
//     .then(response => response.json())
//     .then(data => { console.log(data); })
//     .catch(err => { console.error(err); });
// ────────────────────────────────────────────────
fetch("url")
    .then(response => response.json())
    .then(data => { console.log(data); })
    .catch(err => { console.error(err); });


// ── TODO 5 ──────────────────────────────────────
// Label each Promise state in the comments:
//   a) fetch("...") was just called, server hasn't responded yet
//      State: _____Pending (Promise Pending)______
//   b) The server returned data and .then() ran
//      State: _____Fulfilled (Resolved)______
//   c) The URL was wrong, no response came back
//      State: _____Rejected ______
// ────────────────────────────────────────────────


// ── TODO 6 ──────────────────────────────────────
// Write a fetch() call to:
//   "https://jsonplaceholder.typicode.com/users"
// Chain .then(res => res.json()).then(data => console.log(data))
// Open DevTools (F12) → Console tab to see the result.
// ────────────────────────────────────────────────
fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => console.log(data));


// ── TODO 7 ──────────────────────────────────────
// Select #fetch-btn and add a click listener.
// When clicked:
//   1. Set #fetch-status text to "Loading..."
//   2. fetch("https://jsonplaceholder.typicode.com/users")
//   3. In second .then(), loop users with forEach
//   4. Build HTML and set #user-grid innerHTML
//      Each card should show name and email.
// ────────────────────────────────────────────────
const fetchBtn = document.querySelector("#fetch-btn");
const fetchStatus = document.querySelector("#fetch-status");
const userGrid = document.getElementById("user-grid");

fetchBtn.addEventListener('click', () => {
    fetchStatus.textContent = 'Loading...';
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
    .then(users => {
        let html = '';
        users.forEach(user => {
            html += `
          <div class="user-card">
            <h3>${user.name}</h3>
            <p>${user.email}</p>
          </div>
        `;
        });
        userGrid.innerHTML = html;

        fetchStatus.textContent = 'Loaded';

    })

    .catch(error => {
        fetchStatus.textContent = 'Failed to load users.';
        console.error('Fetch error:', error);
    });

});


// ── TODO 8 ──────────────────────────────────────
// After rendering, update #fetch-status to:
//   "Loaded X users"   (use data.length or users.length)
// ────────────────────────────────────────────────
function renderUsers(users) {

    const statusElement = document.querySelector('#fetch-status');
    statusElement.textContent = `// Loaded ${users.length} users`;
}



// ── TODO 9 ──────────────────────────────────────
// After rendering cards:
//   1. document.querySelector('#json-viewer').textContent
//        = JSON.stringify(data, null, 2)
//   2. Add class "open" to #json-viewer
//   3. Add class "open" to #json-toggle
// ────────────────────────────────────────────────
document.querySelector('#json-viewer').textContent = JSON.stringify(data, null, 2);

document.querySelector('#json-viewer').classList.add('open');
document.querySelector('#json-toggle').classList.add('open');


// ── TODO 10 ─────────────────────────────────────
// Add .catch(err => { ... }) to your fetch chain.
// Inside it:
//   1. Set #fetch-status text = "Error: " + err.message
//   2. Set its style.color = "#f07178"
//   3. Add class "open" to #error-display
//   4. Set #error-display.textContent = err.message
// ────────────────────────────────────────────────
// fetch('https://api.example.com/data')
//     .then(response => response.json())
//     .then(data => {
//         console.log(data);
//     })
//     .catch(error => {
//         console.error('There was an error:', error);
//     });



// ── TODO 11 ─────────────────────────────────────
// Test your error handler:
//   Change the URL to "https://fake.invalid/users"
//   Click Fetch — confirm error appears.
//   Then restore the real URL.
// (No code needed here — just follow the steps.)
// ────────────────────────────────────────────────


// ── TODO 12 ─────────────────────────────────────
// Update your click handler to read the dropdown:
//   const endpoint = document.querySelector('#fetch-select').value;
// Build the URL as:
//   "https://jsonplaceholder.typicode.com" + endpoint
// ────────────────────────────────────────────────
const btn = document.querySelector('#your-button-id');

btn.addEventListener('click', () => {
    const endpoint = document.querySelector('#fetch-select').value;
    const url = "https://jsonplaceholder.typicode.com" + endpoint;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })

        .then(data => {
            console.log('Success:', data);
        })

        .catch(error => {
            console.error('Fetch error:', error.message);
        });

    });

// ── TODO 13 ─────────────────────────────────────
// Inside your .then(data => { ... }), use if/else if
// to render different content per endpoint:
//   /users → name + email
//   /posts → title.slice(0, 50) + body.slice(0, 80)
//   /todos → title + (completed ? "✓ done" : "○ pending")
// ────────────────────────────────────────────────
// const btn = document.querySelector('#your-button-id');
// const display = document.querySelector('#display-area');
//
// btn.addEventListener('click', () => {
//     const endpoint = document.querySelector('#fetch-select').value;
//     const url = "https://jsonplaceholder.typicode.com" + endpoint;
//
//     fetch(url)
//         .then(response => {
//             if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
//             return response.json();
//         })
//         .then(data => {
//
//             display.innerHTML = '';
//
//             const html = data.map(item => {
//                 if (endpoint === '/users') {
//                     return `<p><strong>${item.name}</strong> (${item.email})</p>`;
//                 }
//                 else if (endpoint === '/posts') {
//                     return `<div>
//                     <h3>${item.title.slice(0, 50)}...</h3>
//                     <p>${item.body.slice(0, 80)}...</p>
//                   </div>`;
//                 }
//                 else if (endpoint === '/todos') {
//                     const status = item.completed ? "✓ done" : "○ pending";
//                     return `<p>${item.title} — <em>${status}</em></p>`;
//                 }
//             }).join('');
//
//             display.innerHTML = html;
//         })
//         .catch(error => {
//             display.innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
//         });
// });



// ── TODO 14 (BONUS) ─────────────────────────────
// Add a number input and button to the output panel.
// On click, fetch /users/{id} (single object, not array).
// Render: name, email, phone, website, company.name.
// ────────────────────────────────────────────────


/* ── JSON toggle (wired for you) ── */
document.querySelector('#json-toggle').addEventListener('click', () => {
    const viewer = document.querySelector('#json-viewer');
    const toggle = document.querySelector('#json-toggle');
    viewer.classList.toggle('open');
    toggle.textContent = viewer.classList.contains('open')
        ? '▴ hide raw JSON'
        : '▾ show raw JSON';
});