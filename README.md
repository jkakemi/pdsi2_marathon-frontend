# Think&Code - Frontend

This is the frontend repository for the **Think&Code** platform, a web application built in React to assist competitive programming students at the Federal University of Uberlândia - Monte Carmelo Campus (UFU-MC).

The platform offers personalized tools, such as problem recommendations and AI-powered study plans, to help students improve their skills for competitions like the SBC Programming Marathon and the ICPC.

## Key Features

-   **Secure Authentication:** User registration and login system with JWT tokens.
-   **Public Homepage:** An informative landing page to introduce the project to new users.
-   **User Dashboard:** A personalized start page for logged-in users with quick access to all features.
-   **Problem Recommendations:** A system that analyzes the user's submission history and recommends new problems to practice, focusing on their weak points.
-   **AI-Powered Study Plans:** Generation of custom study plans using a language model (Ollama) to guide the user's learning path.
-   **Profile Management:** Users can view their performance statistics, sync submissions from the Codeforces platform, and edit their personal data and learning goals.
-   **Responsive Design:** The interface is adapted to work on desktops, tablets, and mobile devices.

## Built With

-   **[React.js](https://reactjs.org/):** The main library for building the user interface.
-   **[React Router](https://reactrouter.com/):** for route and navigation management.
-   **[Axios](https://axios-http.com/):** To make HTTP requests to the backend.
-   **[React Markdown](https://github.com/remarkjs/react-markdown):** To render the study plans generated in Markdown format.
-   **[Framer Motion](https://www.framer.com/motion/):** For smooth animations and transitions in the UI.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   **Node.js:** Version 16.x or higher.
-   **npm:** (usually installed with Node.js).
-   **Running Backend:** The [Marathon DB backend server](https://github.com/your-username/marathon-db-backend) (replace with your backend repo link) must be running on port `8080`.

### Installation

1.  **Clone the repo:**
    ```sh
    git clone [https://github.com/jkakemi/marathon-db-frontend.git](https://github.com/jkakemi/marathon-db-frontend.git)
    ```

2.  **Navigate to the project directory:**
    ```sh
    cd marathon-db-frontend
    ```

3.  **Install dependencies:**
    ```sh
    npm install
    ```

4.  **Set up environment variables:**
    -   Create a file named `.env` in the project root.
    -   Add the following line, pointing to your backend's URL:
        ```
        REACT_APP_API_URL=http://localhost:8080/api
        ```

5.  **Start the development server:**
    ```sh
    npm start
    ```
    The application will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
/
├── public/           # Static files, including index.html and favicons
├── src/
│   ├── assets/       # Images and other media assets
│   ├── components/   # Reusable React components (Navbar, Footer, etc.)
│   ├── context/      # Authentication Context (AuthContext)
│   ├── pages/        # Components representing full pages
│   └── services/     # API calls and configuration (Axios)
├── .env              # Environment variables file (NOT versioned)
├── .gitignore        # Files and folders ignored by Git
├── package.json      # Project dependencies and scripts
└── README.md         # This file
```
