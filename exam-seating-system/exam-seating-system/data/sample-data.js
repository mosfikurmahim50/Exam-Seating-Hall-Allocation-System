// Fictional sample data only.
function makeSampleData() {
  const students = [];
  [['CSE', 'CS'], ['EEE', 'EE']].forEach(([dept, p]) => {
    for (let i = 1; i <= 50; i++) {
      const n = String(i).padStart(3, '0');
      students.push({ rollNo: dept + n, name: dept + ' Student ' + n, dept, semester: 5,
        subjects: [p + '501', p + '502'], specialNeeds: i === 7 });
    }
  });
  const hall = (id, floor, rows, blocked) => ({ id, name: 'Hall ' + id, building: 'Main',
    floor, rows, cols: 4, seatsPerBench: 2, blocked });
  const exam = (code, name, date) => ({ id: code, code, name, date, start: '10:00', end: '13:00',
    rollNos: students.filter(s => s.subjects.includes(code)).map(s => s.rollNo) });
  return {
    version: 1,
    students,
    halls: [hall('A', 0, 5, ['5-4-1', '5-4-2']), hall('B', 0, 5, ['5-1-1', '5-1-2']), hall('C', 1, 4, [])],
    exams: [exam('CS501', 'Operating Systems', '2027-01-11'), exam('EE501', 'Power Systems', '2027-01-11'),
            exam('CS502', 'Databases', '2027-01-12'), exam('EE502', 'Control Systems', '2027-01-12')],
    invigilators: ['Invigilator 1', 'Invigilator 2', 'Invigilator 3', 'Invigilator 4', 'Invigilator 5']
      .map((name, i) => ({ id: 'I' + (i + 1), name, dept: i % 2 ? 'EEE' : 'CSE', availability: [] })),
    allocations: []
  };
}
