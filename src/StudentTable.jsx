import StudentRow from './StudentRow';
import './StudentTable.css';

function StudentTable({ students, onUpdate }) {
  const total  = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg    = total === 0
    ? 0
    : Math.round(students.reduce((acc, s) => acc + s.score, 0) / total);

  return (
    <>
      {/* ---- Stats ---- */}
      <div className="stats">
        <div className="stat-box">
          <p className="stat-box__label">TOTAL</p>
          <p className="stat-box__value">{total}</p>
        </div>
        <div className="stat-box">
          <p className="stat-box__label">PASSED</p>
          <p className="stat-box__value">{passed}</p>
        </div>
        <div className="stat-box">
          <p className="stat-box__label">AVG SCORE</p>
          <p className="stat-box__value">{avg}</p>
        </div>
      </div>

      {/* ---- Table ---- */}
      <div className="table-card">
        <div className="table-card__header">
          <span>STUDENT RECORDS</span>
          <span>{total} {total === 1 ? 'entry' : 'entries'}</span>
        </div>

        <table className="score-table">
          <thead>
            <tr>
              <th>NAME</th>
              <th>SCORE</th>
              <th>STATUS</th>
              <th>UPDATE</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={4} className="table-empty">
                  NO RECORDS FOUND — ADD A STUDENT ABOVE
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  onUpdate={onUpdate}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default StudentTable;
