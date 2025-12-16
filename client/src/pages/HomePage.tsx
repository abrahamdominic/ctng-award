import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

interface Nominee {
  id: number;
  name: string;
  votes: number;
}

const HomePage: React.FC = () => {
  const [nominees, setNominees] = useState<Nominee[]>([]);

  useEffect(() => {
    fetchNominees();
  }, []);

  const fetchNominees = async () => {
    try {
      const response = await axios.get(`${API_URL}/nominees`);
      setNominees(response.data);
    } catch (error) {
      console.error('Error fetching nominees:', error);
    }
  };

  const handleVote = async (nomineeId: number) => {
    // For simplicity, using a hardcoded userId. In a real app, this would come from auth context.
    const userId = 1; // Replace with actual logged-in user ID
    if (!userId) {
        alert('You must be logged in to vote.');
        return;
    }

    try {
      await axios.post(`${API_URL}/nominees/${nomineeId}/vote`, { userId });
      fetchNominees(); // Refresh the list
    } catch (error: any) {
      console.error('Error voting:', error);
      alert(error.response?.data?.message || 'An error occurred while voting.');
    }
  };

  return (
    <div>
      <div className="text-center">
        <h1>CTNG Dragging Awards</h1>
        <p className="lead">Who got dragged the most on CTNG?</p>
      </div>

      <ul className="list-group">
        {nominees.map((nominee) => (
          <li key={nominee.id} className="list-group-item d-flex flex-column flex-sm-row justify-content-between align-items-center">
            <div className="w-100 mb-2 mb-sm-0">
                <h5>{nominee.name}</h5>
                <span className="badge bg-primary rounded-pill">{nominee.votes} Votes</span>
            </div>
            <button className="btn btn-success w-100 w-sm-auto" onClick={() => handleVote(nominee.id)}>Vote</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HomePage;
