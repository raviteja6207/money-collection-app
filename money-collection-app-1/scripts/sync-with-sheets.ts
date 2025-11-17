import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';
import { Collection } from '../server/src/models/collection'; // Adjust the import path as necessary
import dotenv from 'dotenv';

dotenv.config();

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
const SHEET_ID = process.env.SHEET_ID; // Google Sheet ID from environment variables
const RANGE = 'Sheet1!A1:D'; // Adjust the range as necessary

const auth = new OAuth2Client(
    process.env.CLIENT_ID,
    process.env.CLIENT_SECRET,
    process.env.REDIRECT_URI
);

async function syncWithSheets(collections: Collection[]) {
    try {
        const sheets = google.sheets({ version: 'v4', auth });
        
        const values = collections.map(collection => [
            collection.customerName,
            collection.amount,
            collection.date,
            collection.serviceType
        ]);

        const resource = {
            values,
        };

        await sheets.spreadsheets.values.append({
            spreadsheetId: SHEET_ID,
            range: RANGE,
            valueInputOption: 'RAW',
            resource,
        });

        console.log('Data synced with Google Sheets successfully.');
    } catch (error) {
        console.error('Error syncing with Google Sheets:', error);
    }
}

export { syncWithSheets };