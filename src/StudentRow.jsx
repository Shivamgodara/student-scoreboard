import { useState } from 'react';
import './StudentRow.css';

function StudentRow({ student, onUpdate }) {
  const [editScore, setEditScore] = useState(String(student.score));
  const isPass = student.score >= 40;

  const handleSave = () => {
    const s = Number(editScore);
    if (!isNaN(s) && s >= 0 && s <= 100) {
      onUpdate(student.id, s);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
  };

  return (
    <tr className={`student-row ${isPass ? 'student-row--pass' : 'student-row--fail'}`}>
      {/* Name */}
      <td className="td td--name">{student.name}</td>

      {/* Score */}
      <td className={`td td--score ${isPass ? 'td--score-pass' : 'td--score-fail'}`}>
        {student.score}
      </td>

      {/* Status badge */}
      <td className="td">
        {isPass ? (
          <span className="badge badge--pass">
            <span className="badge__dot" />
            PASS
          </span>
        ) : (
          <span className="badge badge--fail">
            <span className="badge__dot" />
            FAIL
          </span>
        )}
      </td>

      {/* Update input */}
      <td className="td">
        <div className="update-cell">
          <input
            type="number"
            className="update-input"
            min={0}
            max={100}
            value={editScore}
            onChange={(e) => setEditScore(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn-save" onClick={handleSave}>
            SAVE
          </button>
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;
