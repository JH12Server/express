# My Express MySQL App

This project is a simple Express.js application that connects to a MySQL database. It serves as a starting point for building RESTful APIs and can be easily adapted to use other database engines like MongoDB.

## Table of Contents

- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Adapting to Other Databases](#adapting-to-other-databases)
- [Usage](#usage)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd my-express-mysql-app
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and fill in your database connection details.

## Configuration

The application configuration is located in the `src/config` directory. You can configure the database connection settings in the following files:

- `mysql.ts`: Contains the configuration for connecting to a MySQL database.
- `mongodb.ts`: Contains the configuration for connecting to a MongoDB database.

## Running the Application

To start the server, run the following command:
```
npm start
```

The server will start and listen on the specified port.

## Adapting to Other Databases

To adapt the application for use with MongoDB or another database engine:

1. Update the `.env` file with the appropriate connection string for your chosen database.
2. Modify the `src/db/connection.ts` file to include the logic for connecting to the new database.
3. Ensure that the models and controllers are updated to work with the new database schema and methods.

## Usage

Once the server is running, you can access the API endpoints defined in the `src/routes/userRoutes.ts` file. Use tools like Postman or curl to test the endpoints.

## License

This project is licensed under the MIT License.