import { useState } from 'react';
import Header from './Header';
import AddStudentForm from './AddStudentForm';
import StudentTable from './StudentTable';
import './App.css';

/* Initial sample data */
const initialStudents = [
  { id: 1, name: 'Arjun',  score: 82 },
  { id: 2, name: 'Priya',  score: 37 },
  { id: 3, name: 'Vikram', score: 91 },
  { id: 4, name: 'Meghna', score: 55 },
  { id: 5, name: 'Rohan',  score: 28 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  /* Add a new student */
  const handleAdd = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  /* Update a student's score by id */
  const handleUpdate = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
  };

  return (
    <div className="app">
      <Header />
      <AddStudentForm onAdd={handleAdd} />
      <StudentTable students={students} onUpdate={handleUpdate} />
      <footer className="app-footer">ACADEMIC TERMINAL · SECURE SESSION</footer>
    </div>
  );
}

export default App;
