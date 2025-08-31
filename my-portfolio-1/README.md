# My Portfolio

This project is a personal portfolio website built using React and Tailwind CSS for the frontend, and Node.js with Express for the backend. It showcases my skills, projects, and provides a way for visitors to contact me.

## Project Structure

The project is divided into two main parts: the client and the server.

### Client

The client-side application is located in the `client` directory and includes:

- **src/components**: Contains reusable components such as `Navbar`, `Footer`, and `PortfolioSection`.
- **src/pages**: Contains the main pages of the portfolio: `Home`, `About`, `Projects`, and `Contact`.
- **src/App.tsx**: The main application component that sets up routing for the different pages.
- **src/index.tsx**: The entry point of the React application.
- **src/styles/tailwind.css**: Tailwind CSS styles for the project.
- **public/index.html**: The main HTML file that serves the React application.
- **package.json**: Configuration for the client-side application, including dependencies and scripts.
- **tailwind.config.js**: Configuration file for Tailwind CSS.
- **tsconfig.json**: TypeScript configuration file for the client-side application.

### Server

The server-side application is located in the `server` directory and includes:

- **src/controllers**: Contains the `contactController` for handling contact form submissions.
- **src/routes**: Defines routes for handling contact form submissions.
- **src/middleware**: Contains middleware functions for validating incoming data from the contact form.
- **src/models**: Defines the `Contact` model representing the structure of contact form data.
- **src/app.ts**: The main entry point for the server application, setting up the Express app and middleware.
- **package.json**: Configuration for the server-side application, including dependencies and scripts.
- **tsconfig.json**: TypeScript configuration file for the server-side application.

## Getting Started

To get started with this project, follow these steps:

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

4. Start the server:
   ```
   npm start
   ```

5. In a new terminal, navigate to the client directory and start the React application:
   ```
   cd client
   npm start
   ```

6. Open your browser and go to `http://localhost:3000` to view the portfolio.

## Features

- Responsive design with a mobile-friendly navigation bar.
- Sections for showcasing projects and providing information about myself.
- A contact form that allows visitors to reach out to me.

## License

This project is open-source and available under the [MIT License](LICENSE).