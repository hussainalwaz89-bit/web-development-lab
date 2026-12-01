
// Original portfolio array
const projects = [
    {
        name: "Portfolio Website",
        technology: "HTML and CSS",
        hours: 10,
        completed: true
    },
    {
        name: "FinWise",
        technology: "Python and AI",
        hours: 25,
        completed: true
    },
    {
        name: "JavaScript Dashboard",
        technology: "JavaScript",
        hours: 15,
        completed: false
    }
];

const output = document.getElementById("output");

// Display projects using a loop
function displayProjects(data) {
    let html = "";

    for (const project of data) {
        html += `
            <div class="card">
                <h3>${project.name}</h3>
                <p>Technology: ${project.technology}</p>
                <p>Hours: ${project.hours}</p>
                <p class="${project.completed ? "completed" : "pending"}">
                    Status: ${project.completed ? "Completed" : "In Progress"}
                </p>
            </div>
        `;
    }

    output.innerHTML = html;
}

// Display original array
function showAll() {
    displayProjects(projects);
}

// map() - Extract project names
function showNames() {
    const names = projects.map(project => project.name);

    output.innerHTML = `
        <div class="card">
            <h2>Project Names</h2>
            ${names.map(name => `<p>${name}</p>`).join("")}
        </div>
    `;
}

// filter() - Select completed projects
function showCompleted() {
    const completed = projects.filter(project => project.completed);
    displayProjects(completed);
}

// reduce() - Calculate total hours
function showHours() {
    const total = projects.reduce(
        (sum, project) => sum + project.hours, 0
    );

    output.innerHTML = `
        <div class="card">
            <h2>Total Project Hours</h2>
            <p>${total} hours</p>
        </div>
    `;
}

// Spread operator - Create a new array
function addProject() {
    const newProject = {
        name: "Expense Tracker",
        technology: "JavaScript",
        hours: 8,
        completed: false
    };

    const updatedProjects = [...projects, newProject];

    displayProjects(updatedProjects);

    output.innerHTML += `
        <div class="card">
            <p>Original array: ${projects.length} projects</p>
            <p>Updated array: ${updatedProjects.length} projects</p>
            <p>Original array remains unchanged.</p>
        </div>
    `;
}

// Initial display
showAll();
