# Iostreak Solutions

- [link]()
# Install npm packages
npm install 
# Install Express
npm install express    
# Run Server 
npm run start 
# Install mongoose
npm install mongoose
# Install Mongodb
npm install mongodb

# RUN BACKEND
cd learning-backend
node src/seeder.js
node src/server.js or npm run dev

# Troubleshooting
- If you encounter the error `EADDRINUSE`, it means the port is already in use. You can resolve this by:
  1. Stopping any process using the port (e.g., `npx kill-port 8000`).
  2. Changing the port in the `.env` file (e.g., `PORT=8080`).
