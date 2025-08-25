up: ## Start db + backend + frontend
	docker compose up -d

down: ## Stop all
	docker compose down -v

logs: ## Tail logs
	docker compose logs -f --tail=100

ps: ## Show status
	docker compose ps
