export default function NavBar({ setPage }) {
  return (
    <nav className="bg-white shadow p-4 flex gap-4">
      <button onClick={() => setPage('dashboard')} className="font-medium">Dashboard</button>
      <button onClick={() => setPage('invoices')} className="font-medium">Invoices</button>
      <button onClick={() => setPage('estimates')} className="font-medium">Estimates</button>
      <button onClick={() => setPage('clients')} className="font-medium">Clients</button>
    </nav>
  );
}
