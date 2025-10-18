const form = document.getElementById("dataForm");
const tableBody = document.querySelector("#dataTable tbody");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const value = document.getElementById("value").value;

  const row = document.createElement("tr");
  row.innerHTML = `<td>${name}</td><td>${value}</td>`;
  tableBody.appendChild(row);

  form.reset();
});
