import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const CreateAssignment = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/assignments', {
                title,
                description,
                dueDate: new Date(dueDate).toISOString()
            });
            navigate('/teacher-dashboard');
        } catch(err) {
            console.error(err);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1rem' }}>Create New Assignment</h2>
            <div className="card">
                <form onSubmit={handleSubmit}>
                     <div className="input-group">
                        <label className="input-label">Title</label>
                        <input className="input-field" value={title} onChange={e => setTitle(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Description</label>
                        <textarea className="input-field" rows="4" value={description} onChange={e => setDescription(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Due Date</label>
                        <input type="datetime-local" className="input-field" value={dueDate} onChange={e => setDueDate(e.target.value)} required />
                    </div>
                    <button className="btn btn-primary">Create Assignment</button>
                </form>
            </div>
        </div>
    );
};
export default CreateAssignment;
