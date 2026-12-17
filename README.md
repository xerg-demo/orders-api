# orders-api

Plans, subscriptions, orders and the Stripe webhook for Larkfield Coffee.

> Larkfield Coffee is a fictional company. This repo is part of a demo organization used to show how [Xerg](https://xerg.ai) builds a graph of what a team builds and runs.

## What it talks to

- **Postgres** on AWS RDS (`larkfield-orders`, see `infra/rds.tf`)
- **Stripe** for checkout sessions and the subscription webhook
- **AWS SQS** queue `larkfield-fulfillment`, read by **fulfillment-worker**
- **Upstash Redis** for caching plans and rate limits
- **Sentry** for errors
- Runs on **AWS ECS** (`larkfield-orders-api`), image in ECR

Called by **storefront**.

## Run it

```bash
cp .env.example .env
npm install
npm run dev
```
