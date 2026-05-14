terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# -------------------------------------------------------------------
# AWS Amplify App — static site hosting with HTTPS + CDN
# -------------------------------------------------------------------
resource "aws_amplify_app" "site" {
  name = "safepath-barbados-prototype"

  # Manual deployment (no git repo connected)
  platform = "WEB"

  custom_rule {
    source = "/<*>"
    status = "404-200"
    target = "/index.html"
  }

  tags = {
    Project     = "SafePath Barbados"
    Environment = "prototype"
  }
}

# Create a branch for manual deployment
resource "aws_amplify_branch" "main" {
  app_id      = aws_amplify_app.site.id
  branch_name = "main"

  stage = "PRODUCTION"

  tags = {
    Project     = "SafePath Barbados"
    Environment = "prototype"
  }
}
