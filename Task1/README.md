# Node.js CI/CD Sample

This is a sample Node.js web application set up for continuous integration and deployment using GitHub Actions and Docker.

## Setup

1. Clone this repository.
2. Ensure you have Node.js installed locally for testing.
3. Run `npm install` to install dependencies.
4. Run `npm start` to start the app locally on port 3000.

## CI/CD Pipeline

The CI/CD pipeline is configured using GitHub Actions and runs on every push to the `main` branch.

### Stages:

1. **Test**: Installs dependencies and runs tests.
2. **Build**: Builds a Docker image for the application.
3. **Push**: Logs in to Docker Hub and pushes the image with the `latest` tag.
4. **Deploy**: Placeholder for deployment (e.g., to a cloud platform like AWS, Azure, or a VPS).

### Configuring GitHub Secrets

To enable Docker Hub login in the workflow:

1. Go to your GitHub repository settings.
2. Navigate to "Secrets and variables" > "Actions".
3. Add the following secrets:
   - `DOCKER_USERNAME`: Your Docker Hub username.
   - `DOCKER_PASSWORD`: Your Docker Hub password or access token.

### Testing the Workflow

1. Push changes to the `main` branch.
2. Go to the "Actions" tab in your GitHub repository.
3. Select the latest workflow run to view the logs and status of each step.

### Explanation of Each CI/CD Stage

- **Checkout**: Retrieves the latest code from the repository.
- **Setup Node.js**: Installs Node.js version 18 on the runner.
- **Install Dependencies**: Runs `npm install` to install project dependencies.
- **Run Tests**: Executes `npm test` to run the test suite.
- **Build Docker Image**: Creates a Docker image using the provided Dockerfile.
- **Log in to Docker Hub**: Authenticates with Docker Hub using the provided secrets.
- **Push Docker Image**: Uploads the built image to Docker Hub.
- **Deploy**: (Optional) A placeholder step for deploying the image to a production environment. You can replace this with actual deployment commands for your target platform.
