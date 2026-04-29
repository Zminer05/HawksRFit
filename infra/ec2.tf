resource "aws_instance" "hawksrfit" {
  ami                    = "ami-0c02fb55956c7d316"
  instance_type          = "t3.micro"
  key_name               = "hawksrfit-key"
  vpc_security_group_ids = [aws_security_group.hawksrfit.id]

  tags = {
    Name = "hawksrfit"
  }
}

resource "aws_eip" "hawksrfit" {
  instance = aws_instance.hawksrfit.id
  domain   = "vpc"

  tags = {
    Name = "hawksrfit"
  }
}

