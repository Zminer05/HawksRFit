resource "aws_db_instance" "hawksrfit" {
  identifier        = "hawksrfit-db"
  engine            = "postgres"
  engine_version    = "17.6"
  instance_class    = "db.t3.micro"
  allocated_storage = 20

  username = var.db_username
  password = var.db_password

  publicly_accessible    = true
  skip_final_snapshot    = true
  vpc_security_group_ids = [aws_security_group.hawksrfit.id]

  tags = {
    Name = "hawksrfit-db"
  }
}
