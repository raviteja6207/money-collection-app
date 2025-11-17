import React, { useState } from 'react';

const CollectionForm: React.FC = () => {
    const [customerName, setCustomerName] = useState('');
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Cash');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logic to handle form submission, e.g., API call to save collection
        console.log('Collection submitted:', { customerName, paymentAmount, paymentMethod });
        // Reset form fields
        setCustomerName('');
        setPaymentAmount('');
        setPaymentMethod('Cash');
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="customer-name">Customer Name:</label>
            <input
                type="text"
                id="customer-name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
            />
            <label htmlFor="payment-amount">Payment Amount:</label>
            <input
                type="number"
                id="payment-amount"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                required
            />
            <label htmlFor="payment-method">Payment Method:</label>
            <select
                id="payment-method"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
            >
                <option value="Cash">Cash</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
            </select>
            <button type="submit">Submit Collection</button>
        </form>
    );
};

export default CollectionForm;