output "ec2_public_ip" {
  description = "Public IP of the EC2 instance"
  value       = aws_instance.hawksrfit.public_ip
}

output "rds_endpoint" {
  description = "RDS connection endpoint"
  value       = aws_db_instance.hawksrfit.endpoint
}

output "s3_bucket_name" {
  description = "S3 bucket for file uploads"
  value       = aws_s3_bucket.uploads.bucket
}
