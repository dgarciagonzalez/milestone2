Setup instructions:
--------------------------
1. Clone the repository:
- git clone <repository-url>
- cd course-scheduler

2. Create the required .env files using the provided .env.example files
3. Install dependencies and seed the test users:
- cd auth-server
- npm install
- node util/seed.js


Running the application:
--------------------------
- Open 3 seperate terminals:
1. Terminal 1 - Authentication server
- cd auth-server
- npm install
- node server.js

2. Terminal 2 - Course API server
- cd server
- npm install
- node server.js

3. Terminal 3 - React Frontend
- cd src
- npm install
- npm run dev

4. Open http://localhost:5173 in your browser to access the application


