import React from 'react';
import CollectionForm from '../components/CollectionForm';
import CollectionsList from '../components/CollectionsList';
import Reports from '../components/Reports';

const Dashboard: React.FC = () => {
    return (
        <div>
            <h2>Dashboard</h2>
            <CollectionForm />
            <CollectionsList />
            <Reports />
        </div>
    );
};

export default Dashboard;