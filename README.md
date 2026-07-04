# ReadMe

A lightweight full-stack uptime monitoring application that periodically pings registered URLs and displays their status in real time.

## 1 - Line Setup

- In terminal, open uptime-monitor folder. Run:

```bash
docker compose up --build
```

- Open [http://localhost:5173](http://localhost:5173/)

### Note : Use HTTP not HTTPS

## Testing Steps

### Browser :

1. Click Add URL button on right corner

```bash
Name : Google
URL : https://www.google.com
```

1. Wait for 10-15 seconds for dashboard to load
2. Verify site is Up in the table.
3. Click on the Name of URL to view history
4. Click on the URL to visit site
5. Click Add URL button on right corner

```bash
Name : Broken 
URL : https://this-does-not-exist-xyz.com
```

6. Wait 10-15 seconds for dashboard to load
7. Verify site does not exist
8. Click on Name of URL to view history

## Command Line:

1. Add a health URL : 

```bash
curl -X POST http://localhost:8080/api/urls \
  -H "Content-Type: application/json" \
  -d '{"name": "Google", "url": "https://www.google.com"}'
```

2. Add a broken URL : 

```bash
curl -X POST http://localhost:8080/api/urls \
  -H "Content-Type: application/json" \
  -d '{"name": "Broken", "url": "https://this-does-not-exist-xyz.com"}'
```

3. Wait 10-15 seconds → dashboard updates automatically 

- Google is Up
- Broken is Down

4. Click on any URL to view full history.

## Project Structure

uptime-monitor/
  backend/
  frontend/
  docker-compose.yml
  README.md
  AI_LOG.md

## Tech Stack

- Backend
    - Java 21
    - Spring Boot
    - PostgreSQL
    - WebClient (reactive HTTP)
- Frontend
    - React
    - TypeScript
    - Material UI
- Infrastructure
    - Docker
    - Docker Compose
    - Nginx

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | /api/urls | Register a URL |
| GET | /api/urls | Get all URLs with latest status |
| GET | /api/urls/{id}/history | Get history for a URL |
| DELETE | /api/urls/{id} | Remove a URL |

## Hypothetical Deployment Sketch

```hcl
resource "aws_ecs_cluster" "uptime" {
	name = "uptime-monitor"
}
resource "aws_db_instance" "postgres" {
	engine = "postgres"
	engine_version = "16"
	instance_class = "db.t3.micro"
	db_name = "uptime_monitor"
	username = "postgres"
	password = var.db_password
}
```

- ECS task - backend Spring Boot container
- ECS task - frontend Nginx container
- ALB - routes traffic, SSL termination
- ECR - stores Docker images
- VPC - backend + DB in private subnet, ALB - in public subnet

## Topology in Cloud

Internet 

→ ALB (public subnet) 

→ Frontend ECS (Nginx)

→ Backend ECS (spring boot)

→ RDS PostgreSQL (private subnet)

## Future enhancements

- Faster polling for newly added URLs
- Uptime Statistics
- Paginated History
- Retry policy
- Search and Filter
- Health status change notification
