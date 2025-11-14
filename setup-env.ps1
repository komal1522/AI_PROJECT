# PowerShell script to setup backend .env file
# Run this script: .\setup-env.ps1

Write-Host "=== Backend Environment Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
if (Test-Path "backend\.env") {
    Write-Host "✓ backend\.env file exists" -ForegroundColor Green
} else {
    Write-Host "Creating backend\.env file..." -ForegroundColor Yellow
    
    $envContent = @"
# Server Configuration
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# OpenAI API Key (REQUIRED)
# Get your API key from: https://platform.openai.com/api-keys
OPENAI_API_KEY=your_openai_api_key_here

# Optional: Proxycurl API Key (for LinkedIn)
# PROXYCURL_API_KEY=your_proxycurl_api_key_here

# Optional: Affinda API Key (for resume parsing)
# AFFINDA_API_KEY=your_affinda_api_key_here
"@
    
    $envContent | Out-File -FilePath "backend\.env" -Encoding UTF8
    Write-Host "✓ Created backend\.env file" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Next Steps ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Open backend\.env file" -ForegroundColor Yellow
Write-Host "2. Replace 'your_openai_api_key_here' with your actual OpenAI API key" -ForegroundColor Yellow
Write-Host "3. Get your API key from: https://platform.openai.com/api-keys" -ForegroundColor Cyan
Write-Host "4. Restart the backend server after adding the key" -ForegroundColor Yellow
Write-Host ""
Write-Host "Example:" -ForegroundColor Gray
Write-Host "OPENAI_API_KEY=sk-proj-abc123xyz..." -ForegroundColor DarkGray
Write-Host ""

