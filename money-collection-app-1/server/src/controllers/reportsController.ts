import { Request, Response } from 'express';
import { getCollections } from '../services/googleSheets';

export const generateReport = async (req: Request, res: Response) => {
    try {
        const { startDate, endDate, serviceType } = req.body;

        // Fetch collections from Google Sheets
        const collections = await getCollections(startDate, endDate, serviceType);

        // Process collections to generate report
        const report = collections.map(collection => ({
            id: collection.id,
            customerName: collection.customerName,
            amount: collection.amount,
            date: collection.date,
            serviceType: collection.serviceType,
        }));

        res.status(200).json(report);
    } catch (error) {
        console.error('Error generating report:', error);
        res.status(500).json({ message: 'Error generating report' });
    }
};