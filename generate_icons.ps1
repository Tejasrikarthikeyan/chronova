# Script to generate all required app icons from logo1.png
# Prerequisites: logo1.png must be placed in the project root

param(
    [string]$SourceImage = ".\logo1.png"
)

Add-Type -AssemblyName System.Drawing

function Resize-Image {
    param(
        [string]$InputPath,
        [string]$OutputPath,
        [int]$Width,
        [int]$Height
    )

    $src = [System.Drawing.Image]::FromFile((Resolve-Path $InputPath).Path)
    $bmp = New-Object System.Drawing.Bitmap($Width, $Height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.DrawImage($src, 0, 0, $Width, $Height)
    
    $outputDir = Split-Path $OutputPath -Parent
    if (-not (Test-Path $outputDir)) { New-Item -ItemType Directory -Path $outputDir -Force | Out-Null }
    
    $bmp.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
    $src.Dispose()
    Write-Host "Created: $OutputPath ($Width x $Height)"
}

# ---- Android mipmap sizes ----
$androidResPath = ".\android\app\src\main\res"

$androidSizes = @(
    @{ folder = "mipmap-mdpi";    size = 48  },
    @{ folder = "mipmap-hdpi";    size = 72  },
    @{ folder = "mipmap-xhdpi";   size = 96  },
    @{ folder = "mipmap-xxhdpi";  size = 144 },
    @{ folder = "mipmap-xxxhdpi"; size = 192 }
)

foreach ($entry in $androidSizes) {
    $outPath = Join-Path $androidResPath "$($entry.folder)\ic_launcher.png"
    Resize-Image -InputPath $SourceImage -OutputPath $outPath -Width $entry.size -Height $entry.size
    $outPathRound = Join-Path $androidResPath "$($entry.folder)\ic_launcher_round.png"
    Resize-Image -InputPath $SourceImage -OutputPath $outPathRound -Width $entry.size -Height $entry.size
}

# ---- iOS icon sizes ----
$iosIconPath = ".\ios\internproject\Images.xcassets\AppIcon.appiconset"

$iosSizes = @(
    @{ name = "icon-40.png";   size = 40  },
    @{ name = "icon-60.png";   size = 60  },
    @{ name = "icon-58.png";   size = 58  },
    @{ name = "icon-87.png";   size = 87  },
    @{ name = "icon-80.png";   size = 80  },
    @{ name = "icon-120.png";  size = 120 },
    @{ name = "icon-180.png";  size = 180 },
    @{ name = "icon-1024.png"; size = 1024 }
)

foreach ($entry in $iosSizes) {
    $outPath = Join-Path $iosIconPath $entry.name
    Resize-Image -InputPath $SourceImage -OutputPath $outPath -Width $entry.size -Height $entry.size
}

Write-Host "`nAll icons generated successfully!"
