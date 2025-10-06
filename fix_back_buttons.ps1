# PowerShell script to fix back buttons in all HTML files

$goBackFunction = @"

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
"@

$htmlFiles = Get-ChildItem -Path "." -Filter "*.html" | Where-Object { $_.Name -ne "index.html" }

foreach ($file in $htmlFiles) {
    Write-Host "Processing $($file.Name)..." -ForegroundColor Yellow
    
    try {
        $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
        
        # Remove goBack function from Tailwind script tag if present
        $content = $content -replace '<script src="https://cdn\.tailwindcss\.com">\s*\n\s*//\s*Robust back navigation[\s\S]*?window\.location\.href\s*=\s*[''"]index\.html[''"];\s*\n\s*}\s*\n\s*</script>', '<script src="https://cdn.tailwindcss.com"></script>'
        
        # Check if goBack function exists in the main script section
        $hasGoBackInMainScript = $content -match '(?s)</header>.*function goBack\(\)'
        
        if (-not $hasGoBackInMainScript) {
            # Find the last </script> tag before </body>
            $lastScriptPos = $content.LastIndexOf('</script>')
            
            if ($lastScriptPos -gt 0) {
                # Insert goBack function before the last </script>
                $content = $content.Substring(0, $lastScriptPos) + $goBackFunction + "`n    " + $content.Substring($lastScriptPos)
            }
        }
        
        # Save the file
        Set-Content -Path $file.FullName -Value $content -Encoding UTF8 -NoNewline
        Write-Host "✓ Fixed $($file.Name)" -ForegroundColor Green
    }
    catch {
        Write-Host "✗ Error processing $($file.Name): $_" -ForegroundColor Red
    }
}

Write-Host "`nAll back buttons have been fixed!" -ForegroundColor Cyan
