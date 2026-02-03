import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    const [assignments, setAssignments] = useState([]);

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const response = await api.get('/assignments');
                setAssignments(response.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAssignments();
    }, []);

    return (
        <div>
            <h2>Student Dashboard</h2>
            {assignments.length === 0 ? (
                <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    <p>No assignments available yet.</p>
                </div>
            ) : (
                <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                    {assignments.map(a => (
                        <div key={a.id} className="card">
                            <h3>{a.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Due: {new Date(a.dueDate).toLocaleDateString()}</p>
                            <Link to={`/assignment/${a.id}`} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                                View Assignment
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default StudentDashboard;
