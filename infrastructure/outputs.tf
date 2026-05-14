output "amplify_app_id" {
  description = "Amplify App ID (needed for deployments)"
  value       = aws_amplify_app.site.id
}

output "amplify_url" {
  description = "Amplify default URL (share this with testers)"
  value       = "https://main.${aws_amplify_app.site.default_domain}"
}

output "amplify_branch" {
  description = "Branch name for deployments"
  value       = aws_amplify_branch.main.branch_name
}
