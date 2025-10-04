$filePath = "c:\\Users\\gonde\\Downloads\\cep_final\\notification.html"
$fileContent = Get-Content $filePath -Raw -Encoding UTF8

$replacements = @{
    '<span data-en="Click to Speak Step 1"[^>]*>Click to Speak Step 1</span>' = '<span data-en="Click to Speak Step 1" data-hi="चरण 1 सुनने के लिए क्लिक करें" data-mr="पायरी 1 ऐकण्यासाठी क्लिक करा">Click to Speak Step 1</span>';
    '<span data-en="Click to Speak Step 2"[^>]*>Click to Speak Step 2</span>' = '<span data-en="Click to Speak Step 2" data-hi="चरण 2 सुनने के लिए क्लिक करें" data-mr="पायरी 2 ऐकण्यासाठी क्लिक करा">Click to Speak Step 2</span>';
    '<span data-en="Click to Speak Step 3"[^>]*>Click to Speak Step 3</span>' = '<span data-en="Click to Speak Step 3" data-hi="चरण 3 सुनने के लिए क्लिक करें" data-mr="पायरी 3 ऐकण्यासाठी क्लिक करा">Click to Speak Step 3</span>';
    '<span data-en="Click to Speak Step 4"[^>]*>Click to Speak Step 4</span>' = '<span data-en="Click to Speak Step 4" data-hi="चरण 4 सुनने के लिए क्लिक करें" data-mr="पायरी 4 ऐकण्यासाठी क्लिक करा">Click to Speak Step 4</span>';
}

foreach ($key in $replacements.Keys) {
    $fileContent = $fileContent -replace $key, $replacements[$key]
}

# Save with UTF-8 with BOM, which is often more compatible
$fileContent | Set-Content -Path $filePath -Encoding utf8 -Force

Write-Output "notification.html has been updated."
