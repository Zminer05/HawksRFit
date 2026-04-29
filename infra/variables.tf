variable "aws_region" {
  description = "AWS region to deploy resources in"
  type        = string
  default     = "us-east-1"
}

variable "db_username" {
  description = "RDS master username"
  type        = string
  sensitive   = true
}

variable "db_password" {
  description = "RDS master password"
  type        = string
  sensitive   = true
}

variable "vpc_id" {
  description = "VPC ID to deploy resources in"
  type        = string
}

variable "db_allowed_cidr_blocks" {
  description = "List of IPv4 CIDR blocks allowed to connect to RDS on port 5432"
  type        = list(string)
  default     = []
}

variable "db_allowed_ipv6_cidr_blocks" {
  description = "List of IPv6 CIDR blocks allowed to connect to RDS on port 5432"
  type        = list(string)
  default     = []
}

variable "ec2_key_pair_name" {
  description = "Name of the EC2 key pair for SSH access"
  type        = string
  default     = "hawksrfit-key-new"
}
