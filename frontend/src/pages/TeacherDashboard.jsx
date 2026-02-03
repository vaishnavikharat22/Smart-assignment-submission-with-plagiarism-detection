import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';

const TeacherDashboard = () => {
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Teacher Dashboard</h2>
                <Link to="/create-assignment" className="btn btn-primary">+ New Assignment</Link>
            </div>
            {assignments.length === 0 ? (
                <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    <p>No assignments created yet. Click the button above to create one.</p>
                </div>
            ) : (
                 <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                    {assignments.map(a => (
                        <div key={a.id} className="card">
                            <h3>{a.title}</h3>
                             <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Due: {new Date(a.dueDate).toLocaleDateString()}</p>
                            <Link to={`/assignment/${a.id}`} className="btn" style={{ marginTop: '1rem', background: '#e2e8f0' }}>
                                View Submissions
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default TeacherDashboard;
