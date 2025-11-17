import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
const SHEET_ID = 'your_google_sheet_id_here'; // Replace with your Google Sheet ID

const oauth2Client = new OAuth2Client(
    'your_client_id_here', // Replace with your client ID
    'your_client_secret_here', // Replace with your client secret
    'your_redirect_uri_here' // Replace with your redirect URI
);

oauth2Client.setCredentials({
    refresh_token: 'your_refresh_token_here', // Replace with your refresh token
});

const sheets = google.sheets({ version: 'v4', auth: oauth2Client });

export const appendDataToSheet = async (data: any[]) => {
    try {
        const response = await sheets.spreadsheets.values.append({
            spreadsheetId: SHEET_ID,
            range: 'Sheet1!A1', // Adjust the range as needed
            valueInputOption: 'RAW',
            resource: {
                values: [data],
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error appending data to sheet:', error);
        throw new Error('Failed to append data to Google Sheets');
    }
};

export const getDataFromSheet = async () => {
    try {
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: SHEET_ID,
            range: 'Sheet1!A1:Z100', // Adjust the range as needed
        });
        return response.data.values;
    } catch (error) {
        console.error('Error getting data from sheet:', error);
        throw new Error('Failed to get data from Google Sheets');
    }
};