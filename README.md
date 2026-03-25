# DSA Sheet Web Application

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application for managing Data Structures and Algorithms (DSA) learning sheets. Students can log in, view topic-wise organized problems, track progress, and access learning resources.

## Features

- **Secure Login**: User authentication for students
- **Structured DSA Sheet**: Topic-wise chapters and problems
- **Problem Breakdown**: Subtopics and problems under each chapter
- **Learning Resources**: YouTube tutorials, LeetCode/Codeforces links, articles
- **Difficulty Levels**: Easy, Medium, Hard tagging
- **Progress Tracking**: Checkbox-based progress with persistence across sessions

## System Design

### High-Level Design (HLD)

#### Architecture Diagram
```
Client (React) <--- HTTP/HTTPS ---> Server (Express.js) <--- MongoDB Driver ---> Database (MongoDB)
     |                                       |
     |                                       |
     v                                       v
   Browser                               File System (for static assets)
                                       (Deployed on cloud, e.g., Heroku/AWS)
```

- **Client**: React single-page application handling UI, user interactions, and API calls.
- **Server**: Express.js API server managing business logic, authentication, and database interactions.
- **Database**: MongoDB for storing users, topics, problems, and progress data.
- **Deployment**: Client deployed on static hosting (e.g., Vercel/Netlify), Server on cloud platform (e.g., Heroku/AWS), Database on MongoDB Atlas.

#### Request Flow
1. User accesses the app via browser.
2. Client loads React app, checks for authentication token.
3. If not logged in, redirect to login page.
4. User logs in: Client sends credentials to Server.
5. Server validates credentials, generates JWT token, sends back.
6. Client stores token, fetches user data and DSA sheet.
7. User interacts: Checks progress, views resources.
8. Client sends updates to Server, which persists in DB.

#### Authentication Mechanism
- **JWT-based**: JSON Web Tokens for stateless authentication.
- Password hashing with bcryptjs.
- Token stored in localStorage on client.
- Middleware on server to verify tokens for protected routes.

#### Data Flow for Progress Tracking
1. User checks a problem as completed.
2. Client sends PATCH request to /api/progress with problem ID and user ID.
3. Server verifies user, updates UserProgress collection.
4. On page load, Client fetches progress data and marks checkboxes accordingly.

#### Scalability Considerations (10k-50k users)
- **Horizontal Scaling**: Use load balancers for multiple server instances.
- **Database Sharding**: Shard MongoDB by user ID for progress data.
- **Caching**: Redis for session data and frequently accessed topics.
- **CDN**: For static assets and client bundle.
- **Rate Limiting**: To prevent abuse.
- **Database Indexing**: On user_id, topic_id for fast queries.

### Low-Level Design (LLD)

#### Database Schema

**Users Collection**
```json
{
  "_id": ObjectId,
  "username": String (unique, required),
  "email": String (unique, required),
  "password": String (hashed, required),
  "createdAt": Date,
  "updatedAt": Date
}
```
- Indexes: email (unique), username (unique)

**Topics Collection**
```json
{
  "_id": ObjectId,
  "name": String (required),
  "description": String,
  "order": Number (for sorting),
  "createdAt": Date
}
```
- Indexes: order

**Problems Collection**
```json
{
  "_id": ObjectId,
  "topicId": ObjectId (ref: Topics),
  "title": String (required),
  "description": String,
  "difficulty": String (enum: "Easy", "Medium", "Hard"),
  "youtubeLink": String,
  "leetcodeLink": String,
  "codeforcesLink": String,
  "articleLink": String,
  "order": Number,
  "createdAt": Date
}
```
- Indexes: topicId, difficulty

**UserProgress Collection**
```json
{
  "_id": ObjectId,
  "userId": ObjectId (ref: Users),
  "problemId": ObjectId (ref: Problems),
  "completed": Boolean (default: false),
  "completedAt": Date,
  "createdAt": Date,
  "updatedAt": Date
}
```
- Indexes: userId, problemId (compound unique), userId + completed (for progress stats)

#### Relationships
- Topics 1:N Problems
- Users 1:N UserProgress
- Problems 1:N UserProgress (but unique per user)

#### Indexing Strategy
- Primary indexes on _id.
- Unique indexes on Users.email, Users.username.
- Compound index on UserProgress (userId, problemId) for uniqueness and fast lookups.
- Index on Problems.topicId for filtering problems by topic.
- Index on UserProgress.userId for user's progress.
- Index on Topics.order for sorted topics.

### API Design

#### Authentication
- POST /api/auth/register: Register new user
- POST /api/auth/login: Login user
- POST /api/auth/logout: Logout (client-side token removal)

#### Topics
- GET /api/topics: Get all topics
- GET /api/topics/:id: Get topic by ID

#### Problems
- GET /api/problems?topicId=:id: Get problems by topic
- GET /api/problems/:id: Get problem by ID

#### Progress
- GET /api/progress: Get user's progress
- PATCH /api/progress/:problemId: Update progress for a problem

#### Optional Enhancements
- Pagination for large datasets.
- Search/filter by difficulty.
- Bulk update progress.
- User stats (completion percentage).

### Trade-offs in Design Decisions
- **JWT vs Sessions**: JWT chosen for statelessness and scalability, but requires careful token management (e.g., refresh tokens for long sessions).
- **MongoDB vs SQL**: NoSQL for flexibility in schema, but requires careful indexing for performance.
- **Single DB vs Microservices**: Monolithic for simplicity, but could be split into auth, content, progress services for larger scale.
- **Client-side vs Server-side Rendering**: CSR for fast interactions, but SSR could improve SEO and initial load.
- **Embedded vs Referenced**: Problems embedded in Topics could reduce queries, but referenced for flexibility.

## Installation and Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup
1. cd server
2. npm install
3. Create .env file:
   ```
   MONGO_URI=mongodb://localhost:27017/dsa-sheet
   JWT_SECRET=your-secret-key
   PORT=5000
   ```
4. npm start

### Frontend Setup
1. cd client
2. npm install
3. npm start

### Database Seeding
- Run scripts to populate Topics and Problems collections with DSA data.

## Deployment
- Backend: Deploy to Heroku/AWS with MongoDB Atlas.
- Frontend: Deploy to Vercel/Netlify.
- Environment variables for production.

## Technologies Used
- Frontend: React.js, Axios
- Backend: Node.js, Express.js, JWT, bcryptjs
- Database: MongoDB, Mongoose
- Other: CORS, dotenv

## Contributing
- Follow standard Git workflow.
- Write tests for new features.
- Update documentation.

## License
MIT