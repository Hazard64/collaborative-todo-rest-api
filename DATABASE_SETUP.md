# Database setup

This API uses MongoDB through Mongoose. You can use a local MongoDB Community Server or a MongoDB Atlas cluster.

## Local MongoDB

1. Install and start MongoDB Community Server using the instructions for your operating system.
2. Copy `.env.example` to `.env`.
3. Keep `MONGODB_URI=mongodb://127.0.0.1:27017/collaborative_todo` or set another local database URI.
4. Start the API with `npm run dev` or `npm start`. MongoDB creates the database and collection when the first task is written.

## MongoDB Atlas

1. Create a cluster and a database user in Atlas.
2. Allow the API host in the Atlas network access list.
3. Copy `.env.example` to `.env` and set `MONGODB_URI` to the Atlas connection string. URL-encode any special characters in the username or password.
4. Start the API.

Never commit `.env` or share a connection string containing credentials. The application exits with an error if it cannot connect to MongoDB.
