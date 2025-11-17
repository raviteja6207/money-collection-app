FROM node:14

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY client/package*.json ./client/
COPY server/package*.json ./server/

# Install client dependencies
RUN cd client && npm install

# Install server dependencies
RUN cd server && npm install

# Copy the rest of the application code
COPY client ./client
COPY server ./server

# Expose the ports
EXPOSE 3000 5000

# Start the server
CMD ["sh", "-c", "cd server && npm start & cd client && npm start"]