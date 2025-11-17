import React, { useEffect, useState } from 'react';
import { fetchReports } from '../services/api';

const Reports: React.FC = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilter] = useState({
        service: '',
        paymentMethod: '',
        collector: ''
    });

    useEffect(() => {
        const loadReports = async () => {
            try {
                const data = await fetchReports(filter);
                setReports(data);
            } catch (err) {
                setError('Failed to fetch reports');
            } finally {
                setLoading(false);
            }
        };

        loadReports();
    }, [filter]);

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilter(prev => ({ ...prev, [name]: value }));
    };

    if (loading) return <div>Loading reports...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <h2>Reports</h2>
            <div>
                <label>
                    Service:
                    <select name="service" onChange={handleFilterChange}>
                        <option value="">All</option>
                        <option value="cable">Cable</option>
                        <option value="internet">Internet</option>
                    </select>
                </label>
                <label>
                    Payment Method:
                    <select name="paymentMethod" onChange={handleFilterChange}>
                        <option value="">All</option>
                        <option value="credit">Credit Card</option>
                        <option value="cash">Cash</option>
                    </select>
                </label>
                <label>
                    Collector:
                    <select name="collector" onChange={handleFilterChange}>
                        <option value="">All</option>
                        {/* Add collector options dynamically based on your data */}
                    </select>
                </label>
            </div>
            <ul>
                {reports.map(report => (
                    <li key={report.id}>
                        {report.date}: {report.amount} collected by {report.collector}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Reports;