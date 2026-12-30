# Bitcot GraphQL Serverless Application

## Project Overview

A full-stack GraphQL-based task management application built using React, Node.js, TypeScript, Apollo Server, AWS Lambda and PostgreSQL.

The project demonstrates GraphQL API development, serverless function integration, relational database operations, containerization and AWS infrastructure automation.

The application is being developed locally first and will subsequently be deployed to AWS using ECS Fargate, Amazon RDS, AWS Lambda and Terraform.

## Technology Stack

| Component               | Technology                          |
| ----------------------- | ----------------------------------- |
| Frontend                | React, TypeScript, Vite             |
| GraphQL Client          | Apollo Client                       |
| Backend                 | Node.js, TypeScript                 |
| GraphQL Server          | Apollo Server                       |
| GraphQL Schema          | GraphQL                             |
| Serverless Compute      | AWS Lambda                          |
| Lambda Development      | AWS SAM CLI                         |
| Lambda Bundling         | esbuild                             |
| AWS SDK                 | AWS SDK for JavaScript v3           |
| Database                | PostgreSQL 16                       |
| Local Database          | Docker                              |
| Production Database     | Amazon RDS PostgreSQL (planned)     |
| Containerization        | Docker (planned)                    |
| Container Registry      | Amazon ECR (planned)                |
| Container Orchestration | Amazon ECS Fargate (planned)        |
| Load Balancing          | Application Load Balancer (planned) |
| Infrastructure as Code  | Terraform (planned)                 |
| Cloud Provider          | AWS                                 |

## Current Architecture

### Local Development Architecture

```text
                  React Frontend
                   (Vite)
                     |
                     v
                Apollo Client
                     |
                     v
              Apollo GraphQL Server
                     |
                     v
               GraphQL Resolvers
                     |
                     v
                Lambda Client
                (AWS SDK v3)
                     |
                     v
              SAM Local Endpoint
                     |
              +------+------+
              |             |
              v             v
        GetTasks Lambda  CreateTask Lambda
              |             |
              +------+------+
                     |
                     v
             Shared DB Module
                     |
                     v
             PostgreSQL 16
                (Docker)
```

### Target AWS Architecture

```text
                 Internet
                    |
                    v
             CloudFront / S3
               React Frontend
                    |
                    v
             Application Load
                Balancer
                    |
                    v
              ECS Fargate
             Apollo Server
                    |
                    v
              AWS Lambda
              +---------+
              |         |
              v         v
          GetTasks   CreateTask
              |         |
              +----+----+
                   |
                   v
             Amazon RDS
               PostgreSQL
```

The Apollo GraphQL server will invoke Lambda functions through the AWS SDK. ECS tasks will use IAM task roles rather than static AWS credentials.

## Project Structure

```text
bitcot-graphql-app/
│
├── database/
│   └── migrations/
│       └── 001_create_tasks.sql
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── apollo.ts
│   │   ├── main.tsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── vite.config.ts
│
├── lambda/
│   ├── create-task/
│   │   └── handler.ts
│   ├── get-tasks/
│   │   └── handler.ts
│   └── shared/
│       └── db.ts
│
├── src/
│   ├── database/
│   │   └── connection.ts
│   ├── resolvers/
│   │   └── index.ts
│   ├── schema/
│   │   └── typeDefs.ts
│   ├── services/
│   │   └── lambdaClient.ts
│   └── index.ts
│
├── tests/
├── template.yaml
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Local Development Setup

### Prerequisites

- Node.js 22 or later
- npm
- Docker Desktop with WSL 2 integration
- AWS CLI
- AWS SAM CLI
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOGESHnp/bitcot-graphql-app.git

cd bitcot-graphql-app
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Install Frontend Dependencies

```bash
cd frontend

npm install

cd ..
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

```dotenv
AWS_REGION=ap-south-1

LAMBDA_ENDPOINT=http://127.0.0.1:3001

GET_TASKS_FUNCTION_NAME=GetTasksFunction
CREATE_TASK_FUNCTION_NAME=CreateTaskFunction

DB_HOST=localhost
DB_PORT=5432
DB_NAME=bitcot_tasks
DB_USER=bitcot_user
DB_PASSWORD=<your-local-database-password>
```

Create `env.local.json` for SAM local Lambda execution. Configure the same database variables under the `GetTasksFunction` and `CreateTaskFunction` logical resource names.

**Security:** `.env` and `env.local.json` are excluded from Git. Never commit database passwords or real AWS credentials.

## Local Database Setup

### Start PostgreSQL Container

```bash
docker start bitcot-postgres
```

Verify:

```bash
docker ps
```

PostgreSQL is exposed on:

```text
localhost:5432
```

### Database Details

| Property | Value         |
| -------- | ------------- |
| Database | bitcot_tasks  |
| User     | bitcot_user   |
| Engine   | PostgreSQL 16 |
| Port     | 5432          |

### Database Schema

The application uses a `tasks` table with the following columns:

| Column     | Type         | Description           |
| ---------- | ------------ | --------------------- |
| id         | BIGINT       | Primary key           |
| title      | VARCHAR(255) | Task title            |
| status     | VARCHAR(20)  | PENDING / COMPLETED   |
| created_at | TIMESTAMPTZ  | Creation timestamp    |
| updated_at | TIMESTAMPTZ  | Last update timestamp |

SQL migration:

```text
database/migrations/001_create_tasks.sql
```

## Backend Development

### TypeScript Validation

```bash
npm run typecheck
```

### Build Backend

```bash
npm run build
```

### Start Apollo GraphQL Server

```bash
npm run dev
```

Apollo Server:

```text
http://localhost:4000/
```

## AWS Lambda Development

### Validate SAM Template

```bash
sam validate --lint
```

### Build Lambda Functions

```bash
sam build
```

### Invoke GetTasks Lambda Locally

```bash
sam local invoke GetTasksFunction \
  --env-vars env.local.json
```

### Invoke CreateTask Lambda Locally

Create an event file:

```json
{
  "title": "Test PostgreSQL Integration"
}
```

Save it as `create-task-event.json`, then run:

```bash
sam local invoke CreateTaskFunction \
  --event create-task-event.json \
  --env-vars env.local.json
```

### Start Local Lambda Endpoint

```bash
sam local start-lambda \
  --env-vars env.local.json \
  --port 3001
```

Endpoint:

```text
http://127.0.0.1:3001
```

Keep the terminal running while testing the Apollo server.

## Frontend Development

Start the React application:

```bash
cd frontend

npm run dev
```

Open the Vite development URL:

```text
http://localhost:5173
```

The frontend communicates with Apollo Server through Apollo Client.

## GraphQL API

Apollo Sandbox:

```text
http://localhost:4000/
```

### Get Tasks

```graphql
query {
  getTasks {
    id
    title
    status
  }
}
```

### Create Task

```graphql
mutation {
  createTask(title: "Configure AWS infrastructure") {
    id
    title
    status
  }
}
```

The GraphQL resolvers invoke the corresponding AWS Lambda functions, which perform database operations against PostgreSQL.

## Local Application Startup

Run the following services in separate terminals.

**Terminal 1 — PostgreSQL**

```bash
docker start bitcot-postgres
```

**Terminal 2 — SAM Lambda endpoint**

```bash
sam local start-lambda \
  --env-vars env.local.json \
  --port 3001
```

**Terminal 3 — Apollo GraphQL Server**

```bash
npm run dev
```

**Terminal 4 — React Frontend**

```bash
cd frontend

npm run dev
```

## Implementation Progress

### Completed

- [x] Project initialization
- [x] React frontend development
- [x] Apollo Client integration
- [x] Apollo Server configuration
- [x] GraphQL schema and resolvers
- [x] AWS Lambda handler implementation
- [x] Shared PostgreSQL connection module
- [x] PostgreSQL database and schema
- [x] AWS SAM template configuration
- [x] Lambda bundling using esbuild
- [x] Local Lambda execution
- [x] Lambda-to-PostgreSQL integration
- [x] GraphQL-to-Lambda integration
- [x] React task creation and retrieval
- [x] Database persistence validation through browser refresh

### Pending

- [ ] Complete environment-aware Lambda client configuration
- [ ] Add Dockerfile for Apollo GraphQL Server
- [ ] Build and test Docker image
- [ ] Create Terraform infrastructure repository
- [ ] Provision AWS VPC and subnets
- [ ] Provision Amazon RDS PostgreSQL
- [ ] Configure Lambda VPC connectivity
- [ ] Deploy Lambda functions to AWS
- [ ] Create Amazon ECR repository
- [ ] Deploy Apollo Server to ECS Fargate
- [ ] Configure Application Load Balancer
- [ ] Configure IAM roles and security groups
- [ ] Deploy React frontend to S3 and CloudFront
- [ ] Configure CI/CD pipeline
- [ ] Perform end-to-end AWS deployment validation

## Repository Strategy

The project maintains separate repositories for application development and infrastructure provisioning.

### Application Repository

```text
bitcot-graphql-app
```

Responsibilities:

- React frontend
- Apollo GraphQL Server
- Lambda source code
- Database migrations
- Dockerfile and application build configuration
- SAM deployment configuration

### Infrastructure Repository

```text
bitcot-aws-infrastructure
```

Responsibilities:

- Terraform modules
- VPC and subnet configuration
- Security groups
- IAM roles and policies
- Amazon RDS
- Amazon ECS Fargate
- Application Load Balancer
- Amazon ECR
- Networking and deployment outputs

## AWS Deployment Region

```text
Region: ap-south-1
Location: Asia Pacific (Mumbai)
```

## Project Objective

Build and deploy a GraphQL-based serverless application integrated with PostgreSQL, AWS Lambda and ECS Fargate.

The project demonstrates practical experience in:

- GraphQL API development
- Serverless application architecture
- Relational database integration
- Containerization
- AWS networking and IAM security
- Infrastructure as Code using Terraform
- Application deployment and CI/CD automation

The ultimate goal is to deliver a secure, scalable and maintainable AWS architecture using modern DevOps practices.
