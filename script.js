const programmes = [
  ["Master of Accounting and Finance","Business & Economics","business"],
  ["Master of Islamic Banking and Finance","Business & Economics","business"],
  ["Master of Project Planning and Management","Business & Economics","business"],
  ["Master of Logistics and Procurement Management","Business & Economics","business"],
  ["Master of Rural Development and Pastoral Economics","Business & Economics","business"],
  ["Master of Human Resource Management","Business & Economics","business"],
  ["Master of Accounting and Auditing","Business & Economics","business"],
  ["Master of Agricultural Economics and Agri-business","Business & Economics","business"],
  ["MA Economics Policy and Planning","Business & Economics","business"],
  ["MSc in Developmental Economics","Business & Economics","business"],
  ["Postgraduate Diploma in Monitoring and Evaluation","Diploma","diploma"],
  ["Postgraduate Diploma in Artificial Intelligence","Diploma","diploma"],
  ["Postgraduate Diploma in Investment Management","Diploma","diploma"],
  ["Postgraduate Diploma in Political Science","Diploma","diploma"],
  ["Postgraduate Diploma in Educational Policy and Planning","Diploma","diploma"],
  ["Postgraduate Diploma in Data Science","Diploma","diploma"],
  ["Master of Software Engineering","Engineering & Technology","technology"],
  ["Master of Network Engineering","Engineering & Technology","technology"],
  ["Master of Construction Management","Engineering & Technology","technology"],
  ["Master of Educational Leadership and Management","Education","education"],
  ["Master of Environmental Sciences and Climate Change","Natural Sciences","science"],
  ["Master of Disaster Risk Management","Natural Sciences","science"],
  ["Master of Livestock Production","Natural Sciences","science"],
  ["Master of Dryland Agriculture","Natural Sciences","science"],
  ["LLM in Constitutional and Administrative Law","Law","law"],
  ["Law and Criminal Justice","Law","law"],
  ["Master of Public Health in Epidemiology","Health Sciences","health"],
  ["Master of One Health","Health Sciences","health"],
  ["Master of Health Service Management","Health Sciences","health"],
  ["Master of Reproductive and Sexual Health Research","Health Sciences","health"],
  ["Master of Nutrition and Food Security","Health Sciences","health"],
  ["Master of Arabic Language","Sharia & Islamic Studies","islamic"],
  ["Master of Fiqh","Sharia & Islamic Studies","islamic"],
  ["Master of Education","Sharia & Islamic Studies","islamic"],
  ["Master of Public Administration","Social Sciences & Humanities","social"],
  ["Applied Statistics","Social Sciences & Humanities","social"],
  ["Medical Statistics and Health Data Science","Social Sciences & Humanities","social"],
  ["Research and Data Analysis","Social Sciences & Humanities","social"]
];

const grid = document.getElementById("programGrid");
const search = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
let activeFilter = "all";

function render() {
  const term = search.value.trim().toLowerCase();
  const filtered = programmes.filter(([name, category, group]) =>
    (activeFilter === "all" || group === activeFilter) &&
    (name.toLowerCase().includes(term) || category.toLowerCase().includes(term))
  );
  grid.innerHTML = filtered.map(([name, category]) => `
    <article class="program-card">
      <div class="card-top"></div>
      <div class="card-content">
        <div class="card-category">${category}</div>
        <h3>${name}</h3>
        <div class="card-bottom">
          <span>Programme information</span>
          <a href="https://www.uob-edu.net/" target="_blank" rel="noopener">Learn more ↗</a>
        </div>
      </div>
    </article>`).join("");
  noResults.hidden = filtered.length !== 0;
}
document.getElementById("filters").addEventListener("click", e => {
  const button = e.target.closest("button[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  render();
});
search.addEventListener("input", render);
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
render();
