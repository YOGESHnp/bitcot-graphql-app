# Bitcot GraphQL Serverless Application

## Project Overview

A GraphQL-based application built using Node.js, TypeScript, Apollo Server and AWS Lambda.

The project demonstrates GraphQL API development, serverless compute integration and AWS infrastructure automation.

## Technology Stack

| Component               | Technology                   |
| ----------------------- | ---------------------------- |
| Language                | TypeScript                   |
| Runtime                 | Node.js 22                   |
| GraphQL Server          | Apollo Server                |
| GraphQL Schema          | GraphQL                      |
| Serverless Compute      | AWS Lambda                   |
| Lambda Build            | AWS SAM CLI + esbuild        |
| AWS SDK                 | AWS SDK for JavaScript v3    |
| Database                | Amazon RDS (planned)         |
| Containerization        | Docker (planned)             |
| Container Registry      | Amazon ECR (planned)         |
| Container Orchestration | Amazon ECS Fargate (planned) |
| Infrastructure as Code  | Terraform (planned)          |

## Current Architecture

```text
              Apollo Sandbox
                    |
                    v
              Apollo Server
                    |
                    v
             GraphQL Resolver
                    |
                    v
              Lambda Client
                (AWS SDK)
                    |
                    v
             SAM Local Endpoint
                    |
                    v
             AWS Lambda Function
                    |
                    v
                Task Data
```

## Project Structure

```text
bitcot-graphql-app/
│
├── database/
│   └── migrations/
│
├── lambda/
│   ├── create-task/
│   └── get-tasks/
│       └── handler.ts
│
├── src/
│   ├── resolvers/
│   ├── schema/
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

- Node.js
- npm
- Docker Desktop with WSL integration
- AWS CLI
- AWS SAM CLI
- Git

### Install Dependencies

```bash
npm install
```

### Build Application

```bash
npm run build
```

### TypeScript Validation

```bash
npm run typecheck
```

### Start GraphQL Server

```bash
npm run dev
```

Apollo Server runs locally at:

```text
http://localhost:4000/
```

## AWS Lambda Development

### Validate SAM Template

```bash
sam validate --lint
```

### Build Lambda

```bash
sam build
```

### Invoke Lambda Locally

```bash
sam local invoke GetTasksFunction
```

### Start Local Lambda Endpoint

```bash
sam local start-lambda
```

Default endpoint:

```text
http://127.0.0.1:3001
```

## GraphQL API Testing

Open Apollo Sandbox at:

```text
http://localhost:4000/
```

Execute the following query:

```graphql
query {
  getTasks {
    id
    title
    status
  }
}
```

Expected response:

```json
{
  "data": {
    "getTasks": [
      {
        "id": "1",
        "title": "Deploy AWS infrastructure",
        "status": "COMPLETED"
      },
      {
        "id": "2",
        "title": "Configure CI/CD pipeline",
        "status": "PENDING"
      }
    ]
  }
}
```

## Implementation Progress

- [x] Project initialization
- [x] GraphQL schema configuration
- [x] Apollo Server setup
- [x] GraphQL resolver implementation
- [x] AWS Lambda handler implementation
- [x] AWS SAM template configuration
- [x] Lambda build using esbuild
- [x] Local Lambda execution
- [x] GraphQL and Lambda integration
- [ ] Amazon RDS integration
- [ ] Docker image creation
- [ ] Amazon ECR integration
- [ ] ECS Fargate deployment
- [ ] Terraform infrastructure provisioning
- [ ] CI/CD pipeline implementation

## AWS Deployment

AWS resources will be provisioned using AWS SAM and Terraform.

The application will eventually run on Amazon ECS Fargate, while Lambda functions will execute independently.

## Repository Strategy

The project will use separate repositories for:

1. **Application:** GraphQL application and Lambda source code.
2. **Docker:** Containerization and image build configuration.
3. **Infrastructure:** Terraform configurations for AWS resources.

## Region

AWS Region: `ap-south-1` (Asia Pacific – Mumbai)

## Project Objective

Demonstrate a practical, scalable and automated serverless architecture integrating GraphQL APIs, AWS Lambda, Amazon RDS and containerized application deployment.
