function Navbar() {
  return (
    <nav className="w-full border-b border-slate-200 bg-white px-4 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-lg font-semibold text-slate-900">HawksRFit</h1>
        <ul className="flex gap-4 text-sm text-slate-600">
          <li>Home</li>
          <li>Equipment</li>
          <li>Leaderboards</li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
