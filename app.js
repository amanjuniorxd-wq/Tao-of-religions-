const root = document.getElementById('root');

let transactions = [
  { id: 1, date: '2026-09-05', type: 'credit', category: 'Mishrin Fund Allocation', amount: 1000000 },
  { id: 2, date: '2026-09-05', type: 'debit', category: 'Knowledge & Research', amount: 100000 },
  { id: 3, date: '2026-09-05', type: 'debit', category: 'Human Capital', amount: 150000 },
  { id: 4, date: '2026-09-05', type: 'debit', category: 'Innovation Fund', amount: 200000 },
  { id: 5, date: '2026-09-05', type: 'debit', category: 'Productivity Investment', amount: 100000 }
];

const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
const balance = () => transactions.reduce((s, t) => s + (t.type === 'credit' ? t.amount : -t.amount), 0);

function render() {
  const credits = transactions.filter(t => t.type === 'credit').reduce((s,t) => s+t.amount,0);
  const debits = transactions.filter(t => t.type === 'debit').reduce((s,t) => s+t.amount,0);
  root.innerHTML = `
    <main class="shell">
      <header class="hero">
        <div><span class="eyebrow">MISHRIN SYSTEM</span><h1>Ledger Management</h1><p>Track simulated funds, allocations and expenditures.</p></div>
        <span class="badge">SIMULATION ONLY</span>
      </header>
      <section class="cards">
        <article class="card primary"><span>Current balance</span><strong>${money(balance())}</strong><small>Available simulated funds</small></article>
        <article class="card"><span>Total credits</span><strong>${money(credits)}</strong><small>Funds added</small></article>
        <article class="card"><span>Total debits</span><strong>${money(debits)}</strong><small>Funds allocated</small></article>
      </section>
      <section class="panel">
        <div class="panel-head"><div><h2>Transaction ledger</h2><p>Every entry updates the simulated balance.</p></div><button id="add">＋ Add funds</button></div>
        <div class="table-wrap"><table><thead><tr><th>Date</th><th>Category</th><th>Type</th><th>Amount</th></tr></thead><tbody>
          ${transactions.slice().reverse().map(t => `<tr><td>${t.date}</td><td>${t.category}</td><td><span class="pill ${t.type}">${t.type}</span></td><td class="amount ${t.type}">${t.type==='credit'?'+':'−'}${money(t.amount)}</td></tr>`).join('')}
        </tbody></table></div>
      </section>
      <footer>Fictional ledger • No real money, banking connection, or financial transaction is performed.</footer>
    </main>`;
  document.getElementById('add').onclick = () => {
    const raw = prompt('Enter simulated funds to add (USD):', '100000');
    const amount = Number(raw);
    if (Number.isFinite(amount) && amount > 0) { transactions.push({ id: Date.now(), date: new Date().toISOString().slice(0,10), type:'credit', category:'Manual Fund Addition', amount }); render(); }
  };
}
render();
