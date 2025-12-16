import React from 'react';

interface User {
    id: number;
    username: string;
    voted: boolean;
    profilePicture?: string;
}

interface ProfilePageProps {
    user: User | null;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user }) => {
    if (!user) {
        return <div>Please log in to see your profile.</div>;
    }

    return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2>User Profile</h2>
        <div className="card">
            {user.profilePicture ? (
                <img src={user.profilePicture} className="card-img-top" alt="Profile" />
            ) : (
                <img src="https://via.placeholder.com/150" className="card-img-top" alt="Default Profile" />
            )}
            <div className="card-body">
                <h5 className="card-title">{user.username}</h5>
            </div>
            <ul className="list-group list-group-flush">
                <li className="list-group-item">
                    Voting Status: {user.voted ? <span className="badge bg-success">Voted</span> : <span className="badge bg-secondary">Not Voted</span>}
                </li>
            </ul>
        </div>
      </div>
    </div>
    );
};

export default ProfilePage;
