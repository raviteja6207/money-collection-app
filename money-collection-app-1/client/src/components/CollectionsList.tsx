import React, { useEffect, useState } from 'react';
import { fetchCollections } from '../services/api';
import { Collection } from '../types';

const CollectionsList: React.FC = () => {
    const [collections, setCollections] = useState<Collection[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getCollections = async () => {
            try {
                const data = await fetchCollections();
                setCollections(data);
            } catch (err) {
                setError('Failed to fetch collections');
            } finally {
                setLoading(false);
            }
        };

        getCollections();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Your Collections</h2>
            <ul>
                {collections.map((collection) => (
                    <li key={collection.id}>
                        <strong>{collection.name}</strong> - {collection.amount} - {collection.date}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CollectionsList;