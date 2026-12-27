function renderDashboard(view, data) {
  const seats = data.halls.reduce((n, h) => n + h.rows * h.cols * h.seatsPerBench - h.blocked.length, 0);
  const allocated = data.allocations.reduce((n, a) => n + a.seats.length, 0);
  const unallocated = data.allocations.reduce((n, a) => n + a.unallocated.length, 0);
  const stats = [['Students', data.students.length], ['Halls', data.halls.length],
    ['Exams', data.exams.length], ['Usable seats per session', seats],
    ['Seats allocated', allocated], ['Students unallocated', unallocated]];
  view.innerHTML = '<h1>Dashboard</h1><div class="stats">' + stats.map(([label, n]) =>
    `<div><strong>${Utils.esc(n)}</strong>${Utils.esc(label)}</div>`).join('') + '</div>' +
    (data.allocations.length ? '' : '<p>No seating has been generated yet.</p>');
}
