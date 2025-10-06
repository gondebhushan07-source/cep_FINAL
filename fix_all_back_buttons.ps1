# Fix all back buttons in HTML files
$ErrorActionPreference = "Continue"

$goBackFunction = @'

        // Robust back navigation
        function goBack() {
            try {
                const url = new URL(document.referrer);
                const sameOrigin = url.origin === window.location.origin;
                if (document.referrer && sameOrigin) {
                    window.history.back();
                    return;
                }
            } catch (e) {
                // ignore URL parsing errors
            }
            window.location.href = 'index.html';
        }
'@

# Get all HTML files except index.html
$htmlFiles = Get-ChildItem -Path "." -Filter "*.html" | Where-Object { $_.Name -ne "index.html" }

$fixedCount = 0
$errorCount = 0

foreach ($file in $htmlFiles) {
    Write-Host "Processing: $($file.Name)" -ForegroundColor Cyan
    
    try {
        $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
        $originalContent = $content
        
        # Pattern 1: Remove goBack from Tailwind script tag (wrong location)
        $pattern1 = '<script src="https://cdn\.tailwindcss\.com">\s*\n\s*//\s*Robust back navigation[\s\S]*?window\.location\.href\s*=\s*[''"]index\.html[''"];\s*\n\s*}\s*\n\s*</script>'
        if ($content -match $pattern1) {
            $content = $content -replace $pattern1, '<script src="https://cdn.tailwindcss.com"></script>'
            Write-Host "  - Removed goBack from Tailwind script tag" -ForegroundColor Yellow
        }
        
        # Check if goBack function exists in proper location (after </header>)
        $headerEndPos = $content.IndexOf('</header>')
        $hasGoBackAfterHeader = $false
        
        if ($headerEndPos -gt 0) {
            $afterHeader = $content.Substring($headerEndPos)
            if ($afterHeader -match 'function goBack\(\)') {
                $hasGoBackAfterHeader = $true
                Write-Host "  - goBack function already exists in correct location" -ForegroundColor Green
            }
        }
        
        # If goBack doesn't exist in proper location, add it
        if (-not $hasGoBackAfterHeader) {
            # Find the last </script> tag before </body>
            $lastScriptEndPos = $content.LastIndexOf('</script>')
            
            if ($lastScriptEndPos -gt 0) {
                # Insert goBack function before the last </script>
                $before = $content.Substring(0, $lastScriptEndPos)
                $after = $content.Substring($lastScriptEndPos)
                $content = $before + $goBackFunction + "`n    " + $after
                Write-Host "  - Added goBack function to correct location" -ForegroundColor Green
            }
        }
        
        # Only write if content changed
        if ($content -ne $originalContent) {
            [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
            Write-Host "  ✓ Fixed: $($file.Name)" -ForegroundColor Green
            $fixedCount++
        } else {
            Write-Host "  ✓ No changes needed: $($file.Name)" -ForegroundColor Gray
        }
    }
    catch {
        Write-Host "  ✗ Error processing $($file.Name): $_" -ForegroundColor Red
        $errorCount++
    }
    
    Write-Host ""
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Summary:" -ForegroundColor Cyan
Write-Host "  Total files processed: $($htmlFiles.Count)" -ForegroundColor White
Write-Host "  Files fixed: $fixedCount" -ForegroundColor Green
Write-Host "  Errors: $errorCount" -ForegroundColor $(if ($errorCount -gt 0) { "Red" } else { "Green" })
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "`nAll back buttons have been fixed!" -ForegroundColor Green
