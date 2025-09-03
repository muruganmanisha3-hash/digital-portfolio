
// Array of project objects
const projects = [
  {
    title: "Project One",
    description: "This is a description of project one. It highlights what the project is about.",
    imageUrl: "https://via.placeholder.com/300x200",
    projectUrl: "https://example.com/project-one"
  },
  {
    title: "Project Two",
    description: "Description for project two goes here. You can talk about the technologies used.",
    imageUrl: "https://via.placeholder.com/300x200",
    projectUrl: "https://example.com/project-two"
  },
  {
    title: "Project Three",
    description: "Project three is an exciting project that demonstrates skill in UI/UX design.",
    imageUrl: "https://via.placeholder.com/300x200",
    projectUrl: "https://example.com/project-three"
  }
];

// Function to create project cards dynamically
function displayProjects() {
  const container = document.getElementById('portfolio-container');

  projects.forEach(project => {
    // Create card div
    const card = document.createElement('div');
    card.classList.add('project-card');

    // Project image
    const img = document.createElement('img');
    img.src = project.imageUrl;
    img.alt = project.title;

    // Project title
    const title = document.createElement('h3');
    title.textContent = project.title;

    // Project description
    const desc = document.createElement('p');
    desc.textContent = project.description;

    // Project link
    const link = document.createElement('a');
    link.href = project.projectUrl;
    link.textContent = "View Project";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // Append elements to card
    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(link);

    // Append card to container
    container.appendChild(card);
  });
}

// Call the function on page load
window.onload = displayProjects;
