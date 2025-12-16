import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:3001/api';

interface NominationPageProps {
    user: any; // Replace with a proper user type
}

const NominationPage: React.FC<NominationPageProps> = ({ user }) => {
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    if (!user) {
        return <div>Please log in to nominate someone.</div>;
    }

    const handleNominate = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            await axios.post(`${API_URL}/nominees`, { name });
            setSuccess(`Successfully nominated ${name}!`);
            setName('');
            setTimeout(() => navigate('/'), 2000); // Redirect to home after 2 seconds
        } catch (err: any) {
            setError(err.response?.data?.message || 'Nomination failed');
        }
    };

    return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2>Nominate Someone</h2>
        <p>You can nominate yourself or someone else.</p>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleNominate}>
            <div className="mb-3">
                <label className="form-label">Nominee's Name/Handle</label>
                <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <button type="submit" className="btn btn-primary">Nominate</button>
        </form>
      </div>
    </div>
    );
};

export default NominationPage;
