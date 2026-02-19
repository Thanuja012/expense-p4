let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let chart;

// Save to LocalStorage
function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Add Transaction
function addTransaction() {
  let title = document.getElementById("title").value.trim();
  let amount = Number(document.getElementById("amount").value);
  let category = document.getElementById("category").value;

  if (title === "" || amount === 0) {
    alert(" Please enter valid details!");
    return;
  }

  transactions.push({ title, amount, category });

  saveData();
  displayTransactions();
  updateChart();

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
}

// Display Transactions
function displayTransactions() {
  let list = document.getElementById("transactionList");
  list.innerHTML = "";

  let balance = 0;

  transactions.forEach((t, index) => {
    balance += t.amount;

    let li = document.createElement("li");
    li.innerHTML = `
      ${t.title} (${t.category}) - ₹${t.amount}
      <button class="delete-btn" onclick="deleteTransaction(${index})">X</button>
    `;

    list.appendChild(li);
  });

  document.getElementById("balance").textContent = balance;
}

// Delete Transaction
function deleteTransaction(index) {
  transactions.splice(index, 1);
  saveData();
  displayTransactions();
  updateChart();
}

// Update Chart
function updateChart() {
  let categoryTotals = {};

  transactions.forEach(t => {
    if (!categoryTotals[t.category]) {
      categoryTotals[t.category] = 0;
    }
    categoryTotals[t.category] += t.amount;
  });

  let labels = Object.keys(categoryTotals);
  let data = Object.values(categoryTotals);

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("expenseChart"), {
    type: "pie",
    data: {
      labels: labels,
      datasets: [{
        data: data
      }]
    }
  });
}

// Initial Load
displayTransactions();
updateChart();
