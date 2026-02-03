import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const AssignmentView = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [assignment, setAssignment] = useState(null);
    const [submissionText, setSubmissionText] = useState('');
    const [submissions, setSubmissions] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const assignRes = await api.get(`/assignments/${id}`);
            setAssignment(assignRes.data);
            
            if (user.role === 'TEACHER') {
                const subRes = await api.get(`/submissions/assignment/${id}`);
                setSubmissions(subRes.data);
            }
        };
        fetchData();
    }, [id, user.role]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/submissions/${id}`, { content: submissionText });
            alert('Assignment submitted!');
            setSubmissionText('');
        } catch(err) {
            console.error(err);
        }
    };

    if (!assignment) return <div>Loading...</div>;

    return (
        <div>
            <h2>{assignment.title}</h2>
            <p style={{ margin: '1rem 0' }}>{assignment.description}</p>
            
            {user.role === 'STUDENT' ? (
                <div className="card">
                    <h3>Your Submission</h3>
                    <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
                        <textarea 
                            className="input-field" 
                            rows="10" 
                            placeholder="Paste your assignment content here..."
                            value={submissionText}
                            onChange={(e) => setSubmissionText(e.target.value)}
                            required
                        />
                        <button className="btn btn-primary" style={{ marginTop: '1rem' }}>Submit</button>
                    </form>
                </div>
            ) : (
                <div>
                   <h3>Submissions ({submissions.length})</h3>
                   <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem' }}>
                       {submissions.map(sub => (
                           <div key={sub.id} className="card">
                               <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                   <h4>Student: {sub.student.name}</h4>
                                   <PlagiarismBadge submissionId={sub.id} />
                               </div>
                               <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Submitted: {new Date(sub.submittedAt).toLocaleString()}</p>
                               <div style={{ marginTop: '0.5rem', background: '#f8fafc', padding: '0.5rem', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                                   {sub.content.substring(0, 150)}...
                               </div>
                           </div>
                       ))}
                   </div>
                </div>
            )}
        </div>
    );
};

const PlagiarismBadge = ({ submissionId }) => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/submissions/${submissionId}/report`)
           .then(res => {
               setResults(res.data);
               setLoading(false);
           })
           .catch(() => setLoading(false));
    }, [submissionId]);

    if (loading) return <span>Checking...</span>;
    
    // Find highest similarity
    const maxSimilarity = results.length > 0 
        ? Math.max(...results.map(r => r.similarityPercentage)) 
        : 0;
    
    let color = 'var(--success-color)';
    if (maxSimilarity > 60) color = 'var(--danger-color)';
    else if (maxSimilarity > 30) color = 'var(--warning-color)';

    return (
        <span style={{ 
            fontWeight: 'bold', 
            color: color,
            border: `1px solid ${color}`,
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '0.8rem'
        }}>
            {maxSimilarity.toFixed(1)}% Similarity
            {results.length > 0 && (
                <span style={{ marginLeft: '5px', fontSize: '0.7em', color: 'gray' }} title="Matched with verified source">
                   (Highest Match)
                </span>
            )}
        </span>
    );
};

export default AssignmentView;
