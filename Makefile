.PHONY: help dev test test-unit test-integration test-e2e lint format clean install docker-build docker-up docker-down docker-logs deploy-dev deploy-stage deploy-prod db-migrate db-seed db-reset generate type-check

# Default target
.DEFAULT_GOAL := help

# Colors for output
BLUE := \033[0;34m
GREEN := \033[0;32m
RED := \033[0;31m
NC := \033[0m # No Color

# Help target
help: ## Show this help message
	@echo '$(BLUE)Available commands:$(NC)'
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(GREEN)%-20s$(NC) %s\n", $$1, $$2}'

# Development
dev: ## Start development environment
	@echo '$(BLUE)Starting development server...$(NC)'
	npm run dev

install: ## Install dependencies
	@echo '$(BLUE)Installing dependencies...$(NC)'
	npm install

clean: ## Clean build artifacts and dependencies
	@echo '$(RED)Cleaning build artifacts...$(NC)'
	rm -rf .next out dist coverage node_modules/.cache
	@echo '$(GREEN)Clean complete!$(NC)'

# Testing
test: ## Run all tests with coverage
	@echo '$(BLUE)Running all tests...$(NC)'
	npm run test

test-unit: ## Run unit tests only
	@echo '$(BLUE)Running unit tests...$(NC)'
	npm run test:unit

test-integration: ## Run integration tests only
	@echo '$(BLUE)Running integration tests...$(NC)'
	npm run test:integration

test-e2e: ## Run E2E tests
	@echo '$(BLUE)Running E2E tests...$(NC)'
	npm run test:e2e

test-watch: ## Run tests in watch mode
	@echo '$(BLUE)Running tests in watch mode...$(NC)'
	npm run test:watch

# Code Quality
lint: ## Run linters
	@echo '$(BLUE)Running linters...$(NC)'
	npm run lint

format: ## Format code with Prettier
	@echo '$(BLUE)Formatting code...$(NC)'
	npm run format

format-check: ## Check code formatting
	@echo '$(BLUE)Checking code formatting...$(NC)'
	npm run format:check

type-check: ## Run TypeScript type checking
	@echo '$(BLUE)Running TypeScript type check...$(NC)'
	npm run type-check

# Docker Commands
docker-build: ## Build Docker images
	@echo '$(BLUE)Building Docker images...$(NC)'
	docker-compose build

docker-up: ## Start Docker containers
	@echo '$(BLUE)Starting Docker containers...$(NC)'
	docker-compose up -d
	@echo '$(GREEN)Containers started! App available at http://localhost:3000$(NC)'

docker-down: ## Stop Docker containers
	@echo '$(BLUE)Stopping Docker containers...$(NC)'
	docker-compose down

docker-logs: ## View Docker container logs
	@echo '$(BLUE)Viewing Docker logs...$(NC)'
	docker-compose logs -f

docker-restart: ## Restart Docker containers
	@echo '$(BLUE)Restarting Docker containers...$(NC)'
	docker-compose restart

docker-clean: ## Remove Docker containers and volumes
	@echo '$(RED)Removing Docker containers and volumes...$(NC)'
	docker-compose down -v
	@echo '$(GREEN)Docker cleanup complete!$(NC)'

docker-build-prod: ## Build production Docker image
	@echo '$(BLUE)Building production Docker image...$(NC)'
	docker build -f .docker/production/Dockerfile -t meta-nextjs-app:latest .

# Database (Supabase)
db-migrate: ## Run database migrations
	@echo '$(BLUE)Running database migrations...$(NC)'
	@echo '$(RED)Not implemented yet - configure Supabase migrations$(NC)'

db-seed: ## Seed database
	@echo '$(BLUE)Seeding database...$(NC)'
	@echo '$(RED)Not implemented yet - configure database seeding$(NC)'

db-reset: ## Reset database
	@echo '$(RED)Resetting database...$(NC)'
	@echo '$(RED)Not implemented yet - configure database reset$(NC)'

# Code Generation
generate: ## Generate types and code
	@echo '$(BLUE)Generating types...$(NC)'
	@echo '$(RED)Not implemented yet - configure code generation$(NC)'

# Deployment
deploy-dev: ## Deploy to development environment
	@echo '$(BLUE)Deploying to development...$(NC)'
	@echo '$(RED)Configure deployment in GitHub Actions or Vercel CLI$(NC)'

deploy-stage: ## Deploy to staging environment
	@echo '$(BLUE)Deploying to staging...$(NC)'
	@echo '$(RED)Configure deployment in GitHub Actions or Vercel CLI$(NC)'

deploy-prod: ## Deploy to production environment
	@echo '$(BLUE)Deploying to production...$(NC)'
	@echo '$(RED)Configure deployment in GitHub Actions or Vercel CLI$(NC)'

# CI/CD Simulation
ci: lint type-check test ## Run CI pipeline locally
	@echo '$(GREEN)CI pipeline completed successfully!$(NC)'

# Development Setup
setup: install ## Complete development setup
	@echo '$(BLUE)Setting up development environment...$(NC)'
	@if [ ! -f .env.local ]; then \
		echo '$(BLUE)Creating .env.local from .env.example...$(NC)'; \
		cp .env.example .env.local; \
		echo '$(RED)Please update .env.local with your actual values$(NC)'; \
	fi
	@echo '$(GREEN)Setup complete!$(NC)'
	@echo '$(BLUE)Run "make dev" to start the development server$(NC)'
