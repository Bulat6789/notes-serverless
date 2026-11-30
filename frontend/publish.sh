#!/usr/bin/env bash
set -euo pipefail
ENDPOINT="http://localhost:4566"
BUCKET="notes-frontend-bucket"
AWS_CMD="../.venv/bin/aws"

export AWS_ACCESS_KEY_ID=test
export AWS_SECRET_ACCESS_KEY=test
export AWS_DEFAULT_REGION=us-east-1

echo "Очищаем бакет..."
$AWS_CMD --endpoint-url "$ENDPOINT" s3 rm "s3://$BUCKET" --recursive

echo "Загружаем файлы..."
$AWS_CMD --endpoint-url "$ENDPOINT" s3 cp dist/ "s3://$BUCKET" --recursive

echo "Готово!"
