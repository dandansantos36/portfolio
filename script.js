</> JavaScript

const projects = [
  {
    title: "Portfólio HTML",
    description: "Meu primeiro site com HTML e CSS",
    link: "https://github.com/seuusuario/projeto1"
  },
  {
    title: "Calculadora JS",
    description: "Projeto de JavaScript básico",
    link: "https://github.com/seuusuario/projeto2"
  },
  {
    title: "Site pessoal",
    description: "Meu portfólio simples",
    link: "https://github.com/seuusuario/projeto3"
  }
];

const container = document.getElementById("projects");

projects.forEach(project => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <a href="${project.link}" target="_blank">Ver projeto</a>
  `;

  container.appendChild(card);
});