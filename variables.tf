variable "region" {
  description = "AWS region (Floci не зависит от реального region)"
  type        = string
  default     = "us-east-1"
}

variable "aws_endpoint" {
  description = "Эндпоинт Floci"
  type        = string
  default     = "http://localhost:4566"
}

variable "app_name" {
  description = "Префикс имён ресурсов"
  type        = string
  default     = "notes"
}

variable "user_password" {
  description = "Пароль тестового пользователя Cognito (только dev!)"
  type        = string
  sensitive   = true
  default     = "Notes#2024"
}

variable "s3_frontend_bucket" {
  description = "Имя S3-бакета со статикой фронтенда"
  type        = string
  default     = "notes-frontend-bucket"
}

variable "cors_origins" {
  description = "Разрешённые origin'ы фронтенда (они же redirect-uri для Cognito)"
  type        = list(string)
  default     = ["http://localhost:5173", "http://localhost:3000", "http://localhost:8080"]
}
