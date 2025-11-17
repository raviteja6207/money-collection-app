# Money Collection App

## Overview
The Money Collection App is a web-based application designed for managing money collection and reporting for Cable and Internet services. It provides an easy-to-use interface for money collectors to enter collection details, generate reports, and manage user access roles.

## Features
- **User Authentication**: Secure login for money collectors.
- **Collection Entry Workflow**: Simple form for entering collection details, including customer search and payment options.
- **Collections List**: View and filter collections made by the user.
- **Reporting Section**: Generate reports for daily, weekly, and monthly collections, with options to filter by service and payment method.
- **Google Sheets Integration**: Sync collection data with Google Sheets for easy reporting and data management.
- **User Access Roles**: Manage different user roles to control access to various functionalities.

## Project Structure
```
money-collection-app
├── client
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── App.tsx
│   │   ├── components
│   │   │   ├── CollectionForm.tsx
│   │   │   ├── CollectionsList.tsx
│   │   │   ├── Reports.tsx
│   │   │   └── Auth
│   │   │       └── Login.tsx
│   │   ├── pages
│   │   │   └── Dashboard.tsx
│   │   ├── services
│   │   │   └── api.ts
│   │   ├── styles
│   │   │   └── main.css
│   │   └── types
│   │       └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── server
│   ├── src
│   │   ├── index.ts
│   │   ├── routes
│   │   │   ├── collections.ts
│   │   │   └── reports.ts
│   │   ├── controllers
│   │   │   ├── collectionsController.ts
│   │   │   └── reportsController.ts
│   │   ├── services
│   │   │   ├── googleSheets.ts
│   │   │   └── auth.ts
│   │   ├── models
│   │   │   └── collection.ts
│   │   ├── middleware
│   │   │   └── authMiddleware.ts
│   │   └── types
│   │       └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── scripts
│   └── sync-with-sheets.ts
├── tests
│   ├── client
│   └── server
├── .gitignore
├── docker-compose.yml
├── Dockerfile
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the client directory and install dependencies:
   ```
   cd client
   npm install
   ```
3. Navigate to the server directory and install dependencies:
   ```
   cd ../server
   npm install
   ```
4. Set up environment variables by copying `.env.example` to `.env` and filling in the required values.

## Usage
1. Start the server:
   ```
   cd server
   npm start
   ```
2. Start the client:
   ```
   cd client
   npm start
   ```
3. Access the application at `http://localhost:3000`.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.