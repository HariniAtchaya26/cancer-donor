let donations = JSON.parse(localStorage.getItem("donations")) || [];

function addDonation() {
  const name = document.getElementById("donorName").value.trim();
  const amount = document.getElementById("donationAmount").value.trim();
  const date = document.getElementById("donationDate").value.trim();

  if (name === "" || amount === "" || date === "") {
    alert("Please fill all fields!");
    return;
  }

  const donation = {
    name: name,
    amount: Number(amount),
    date: date
  };

  donations.push(donation);
  localStorage.setItem("donations", JSON.stringify(donations));

  document.getElementById("donorName").value = "";
  document.getElementById("donationAmount").value = "";
  document.getElementById("donationDate").value = "";

  updateDashboard();
}

function updateDashboard() {
  let total = 0;
  donations.forEach(d => total += d.amount);

  document.getElementById("totalAmount").innerText = "₹" + total;
  document.getElementById("totalDonors").innerText = donations.length;

  let avg = donations.length ? (total / donations.length).toFixed(2) : 0;
  document.getElementById("avgDonation").innerText = "₹" + avg;

  const table = document.getElementById("tableBody");
  table.innerHTML = "";

  donations.forEach(d => {
    const row = `
      <tr>
        <td>${d.name}</td>
        <td>₹${d.amount}</td>
        <td>${d.date}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

function exportCSV() {
  if (donations.length === 0) {
    alert("No donations to export!");
    return;
  }

  let csv = "Name,Amount,Date\n";
  donations.forEach(d => {
    csv += `${d.name},${d.amount},${d.date}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "donations.csv";
  link.click();
}

updateDashboard();
