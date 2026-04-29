import { useState } from 'react';
import './AddStudentForm.css';

function AddStudentForm({ onAdd }) {
  const [name, setName]   = useState('');
  const [score, setScore] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    if (!name.trim()) {
      setError('Student name is required.');
      return;
    }
    const s = Number(score);
    if (score === '' || isNaN(s) || s < 0 || s > 100) {
      setError('Enter a valid score between 0 and 100.');
      return;
    }
    onAdd({ id: Date.now(), name: name.trim(), score: s });
    setName('');
    setScore('');
    setError('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className="form-card">
      <div className="form-card__header">
        <span>
          <span className="blink-dot" />
          REGISTER STUDENT
        </span>
        <span>NEW ENTRY</span>
      </div>

      <div className="form-row">
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          className="form-input"
        />
        <input
          type="number"
          placeholder="Score (0–100)"
          value={score}
          min={0}
          max={100}
          onChange={(e) => setScore(e.target.value)}
          onKeyDown={handleKeyDown}
          className="form-input form-input--short"
        />
        <button className="btn-add" onClick={handleAdd}>
          + ADD
        </button>
      </div>

      {error && <p className="form-error">⚠ {error}</p>}
    </div>
  );
}

export default AddStudentForm;
