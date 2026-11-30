output "appsync_api_id" {
  description = "AppSync API ID"
  value       = aws_appsync_graphql_api.notes.id
}

output "graphql_endpoint" {
  description = "AppSync GraphQL endpoint (Floci)"
  value       = "${var.aws_endpoint}/v1/apis/${aws_appsync_graphql_api.notes.id}/graphql"
}

output "cognito_user_pool_id" {
  description = "Cognito user pool ID"
  value       = aws_cognito_user_pool.notes.id
}

output "cognito_client_id" {
  description = "Cognito web client ID"
  value       = aws_cognito_user_pool_client.web.id
}

output "token_endpoint" {
  description = "Cognito OAuth2 token endpoint (Floci)"
  value       = "${var.aws_endpoint}/cognito-idp/oauth2/token"
}

output "demo_user" {
  description = "Demo user email"
  value       = "dev@example.com"
}

output "demo_password" {
  description = "Demo user password"
  value       = var.user_password
  sensitive   = true
}

output "dynamodb_table" {
  description = "DynamoDB table name"
  value       = aws_dynamodb_table.notes.name
}
