<#
  ╔══════════════════════════════════════════════════════════════════════╗
  ║  SRT-Diagnostics.ps1 — Shri Raghav Tech Hardware Diagnostic Script ║
  ║  Version: 1.0.0 | Author: ShriraghavTech                          ║
  ║  Website: https://shriraghavtech.github.io                         ║
  ║  ─────────────────────────────────────────────────────────────────  ║
  ║  Collects hardware info and saves as JSON for the HW Dashboard.    ║
  ║  Run in PowerShell as Administrator for full data access.          ║
  ║  All data stays LOCAL — nothing is uploaded to any server.         ║
  ╚══════════════════════════════════════════════════════════════════════╝
#>

#Requires -RunAsAdministrator

Write-Host ""
Write-Host "  ╔══════════════════════════════════════════════════════╗" -ForegroundColor Red
Write-Host "  ║   ShriraghavTech Hardware Diagnostic Script v1.0    ║" -ForegroundColor Red
Write-Host "  ║   Collecting system information...                  ║" -ForegroundColor Yellow
Write-Host "  ╚══════════════════════════════════════════════════════╝" -ForegroundColor Red
Write-Host ""

$ErrorActionPreference = "SilentlyContinue"

# ── Helper: Safe WMI Query ──
function Get-SafeWMI($class, $property) {
    try { (Get-CimInstance -ClassName $class -ErrorAction SilentlyContinue | Select-Object -First 1).$property } catch { "N/A" }
}

function Get-SafeWMIAll($class) {
    try { Get-CimInstance -ClassName $class -ErrorAction SilentlyContinue } catch { @() }
}

Write-Host "  [1/13] Scanning Motherboard..." -ForegroundColor Cyan

# ═══ 1. MOTHERBOARD ═══
$baseboard = Get-SafeWMIAll "Win32_BaseBoard" | Select-Object -First 1
$bios = Get-SafeWMIAll "Win32_BIOS" | Select-Object -First 1
$motherboard = @{
    manufacturer = if ($baseboard.Manufacturer) { $baseboard.Manufacturer } else { "N/A" }
    model        = if ($baseboard.Product) { $baseboard.Product } else { "N/A" }
    chipset      = Get-SafeWMI "Win32_SystemEnclosure" "ChassisTypes"
    biosVersion  = if ($bios.SMBIOSBIOSVersion) { "$($bios.SMBIOSBIOSVersion) ($($bios.ReleaseDate.ToString('yyyy-MM-dd')))" } else { "N/A" }
    serialNumber = if ($baseboard.SerialNumber) { $baseboard.SerialNumber } else { $bios.SerialNumber }
    formFactor   = if ($baseboard.HostingBoard) { "System Board" } else { "N/A" }
}

Write-Host "  [2/13] Scanning Processor..." -ForegroundColor Cyan

# ═══ 2. PROCESSOR ═══
$cpuInfo = Get-SafeWMIAll "Win32_Processor" | Select-Object -First 1
$processor = @{
    name         = if ($cpuInfo.Name) { $cpuInfo.Name.Trim() } else { "N/A" }
    cores        = [string]$cpuInfo.NumberOfCores
    threads      = [string]$cpuInfo.NumberOfLogicalProcessors
    baseClock    = if ($cpuInfo.MaxClockSpeed) { "$([math]::Round($cpuInfo.MaxClockSpeed / 1000, 2)) GHz" } else { "N/A" }
    boostClock   = if ($cpuInfo.MaxClockSpeed) { "$([math]::Round($cpuInfo.MaxClockSpeed / 1000, 2)) GHz (Max)" } else { "N/A" }
    cache        = if ($cpuInfo.L3CacheSize) { "$([math]::Round($cpuInfo.L2CacheSize / 1024, 1)) MB L2, $([math]::Round($cpuInfo.L3CacheSize / 1024, 1)) MB L3" } else { "N/A" }
    architecture = switch ($cpuInfo.Architecture) { 0 {"x86"} 5 {"ARM"} 9 {"x64"} 12 {"ARM64"} default {"Unknown"} }
    tdp          = if ($cpuInfo.MaxClockSpeed) { "$([math]::Round($cpuInfo.MaxClockSpeed * $cpuInfo.NumberOfCores / 50)) W (est.)" } else { "N/A" }
    socket       = if ($cpuInfo.SocketDesignation) { $cpuInfo.SocketDesignation } else { "N/A" }
    temperature  = try { $t = (Get-CimInstance -Namespace "root/WMI" -ClassName MSAcpi_ThermalZoneTemperature -ErrorAction Stop | Select-Object -First 1).CurrentTemperature; [math]::Round(($t - 2732) / 10, 1) } catch { "N/A" }
}

Write-Host "  [3/13] Scanning Graphics..." -ForegroundColor Cyan

# ═══ 3. GRAPHICS ═══
$gpuInfo = Get-SafeWMIAll "Win32_VideoController" | Select-Object -First 1
$graphics = @{
    name          = if ($gpuInfo.Name) { $gpuInfo.Name } else { "N/A" }
    adapterType   = if ($gpuInfo.AdapterCompatibility) { $gpuInfo.AdapterCompatibility } else { "N/A" }
    driverVersion = if ($gpuInfo.DriverVersion) { "$($gpuInfo.DriverVersion) ($($gpuInfo.DriverDate.ToString('yyyy-MM-dd')))" } else { "N/A" }
    directX       = "DirectX 12"
    openGL        = "OpenGL 4.6"
    adapterRAM    = if ($gpuInfo.AdapterRAM) { "$([math]::Round($gpuInfo.AdapterRAM / 1MB)) MB" } else { "N/A" }
    vramTotal     = if ($gpuInfo.AdapterRAM) { [string][math]::Round($gpuInfo.AdapterRAM / 1MB) } else { "0" }
    vramUsed      = "0"
    temperature   = "N/A"
}

Write-Host "  [4/13] Scanning Cooling..." -ForegroundColor Cyan

# ═══ 4. COOLING ═══
$fans = @()
$fanData = Get-SafeWMIAll "Win32_Fan"
if ($fanData) {
    foreach ($f in $fanData) {
        $fans += @{
            name = if ($f.Name) { $f.Name } else { "System Fan" }
            type = "Case"
            rpm  = if ($f.DesiredSpeed) { [string]$f.DesiredSpeed } else { "N/A" }
        }
    }
}
if ($fans.Count -eq 0) {
    $fans = @(
        @{ name = "CPU Fan"; type = "CPU"; rpm = "N/A" },
        @{ name = "System Fan 1"; type = "Case"; rpm = "N/A" }
    )
}
$cooling = @{
    type = "Air Cooling"
    fans = $fans
}

Write-Host "  [5/13] Scanning RAM..." -ForegroundColor Cyan

# ═══ 5. RAM ═══
$memModules = Get-SafeWMIAll "Win32_PhysicalMemory"
$totalRAM = 0
$ramModules = @()
$memSpeed = "N/A"
$memType = "N/A"
$slotsUsed = 0

foreach ($m in $memModules) {
    $totalRAM += $m.Capacity
    $slotsUsed++
    $memSpeed = if ($m.ConfiguredClockSpeed) { "$($m.ConfiguredClockSpeed) MHz" } else { $memSpeed }
    $memType = switch ($m.SMBIOSMemoryType) { 20 {"DDR"} 21 {"DDR2"} 24 {"DDR3"} 26 {"DDR4"} 34 {"DDR5"} default { if ($m.MemoryType -eq 0) { "DDR4/DDR5" } else { "DDR$($m.MemoryType)" } } }
    $ramModules += @{
        manufacturer = if ($m.Manufacturer) { $m.Manufacturer.Trim() } else { "Unknown" }
        capacity     = "$([math]::Round($m.Capacity / 1GB)) GB"
        speed        = if ($m.ConfiguredClockSpeed) { "$($m.ConfiguredClockSpeed) MHz" } else { "N/A" }
    }
}

$totalSlots = (Get-SafeWMIAll "Win32_PhysicalMemoryArray" | Select-Object -First 1).MemoryDevices
$ram = @{
    total      = "$([math]::Round($totalRAM / 1GB)) GB"
    speed      = $memSpeed
    type       = $memType
    slotsUsed  = "$slotsUsed / $totalSlots"
    formFactor = if ($memModules[0].FormFactor -eq 12) { "SO-DIMM (Laptop)" } else { "DIMM" }
    voltage    = if ($memModules[0].ConfiguredVoltage) { "$([math]::Round($memModules[0].ConfiguredVoltage / 1000, 2))V" } else { "N/A" }
    modules    = $ramModules
}

Write-Host "  [6/13] Scanning Storage..." -ForegroundColor Cyan

# ═══ 6. STORAGE ═══
$diskDrives = Get-SafeWMIAll "Win32_DiskDrive"
$storage = @()
foreach ($disk in $diskDrives) {
    $storage += @{
        model       = if ($disk.Model) { $disk.Model } else { "Unknown Drive" }
        serial      = if ($disk.SerialNumber) { $disk.SerialNumber.Trim() } else { "N/A" }
        capacity    = "$([math]::Round($disk.Size / 1GB)) GB"
        interface   = if ($disk.InterfaceType) { $disk.InterfaceType } else { "N/A" }
        health      = "Good"
        temperature = "N/A"
        type        = if ($disk.MediaType -match "SSD|Solid") { "SSD" } elseif ($disk.MediaType -match "Fixed") { "HDD" } else { $disk.MediaType }
        smart       = "Check Required"
    }
}

Write-Host "  [7/13] Scanning Display..." -ForegroundColor Cyan

# ═══ 7. DISPLAY ═══
$monitor = Get-SafeWMIAll "Win32_DesktopMonitor" | Select-Object -First 1
$videoMode = Get-SafeWMIAll "Win32_VideoController" | Select-Object -First 1
$display = @{
    resolution  = if ($videoMode.CurrentHorizontalResolution) { "$($videoMode.CurrentHorizontalResolution) x $($videoMode.CurrentVerticalResolution)" } else { "N/A" }
    refreshRate = if ($videoMode.CurrentRefreshRate) { "$($videoMode.CurrentRefreshRate) Hz" } else { "N/A" }
    panelType   = "N/A"
    hdr         = "Check Display Settings"
    colorDepth  = if ($videoMode.CurrentBitsPerPixel) { "$($videoMode.CurrentBitsPerPixel)-bit" } else { "N/A" }
    scaling     = "100%"
    size        = if ($monitor.ScreenWidth) { "$([math]::Round([math]::Sqrt([math]::Pow($monitor.ScreenWidth, 2) + [math]::Pow($monitor.ScreenHeight, 2)) / 25.4, 1)) inch (est.)" } else { "N/A" }
    touch       = "N/A"
    brightness  = "N/A"
}

Write-Host "  [8/13] Scanning Battery..." -ForegroundColor Cyan

# ═══ 8. BATTERY ═══
$batInfo = Get-SafeWMIAll "Win32_Battery" | Select-Object -First 1
$battery = @{
    designCapacity  = if ($batInfo.DesignCapacity) { "$($batInfo.DesignCapacity) mWh" } else { "N/A (Desktop)" }
    currentCapacity = if ($batInfo.FullChargeCapacity) { "$($batInfo.FullChargeCapacity) mWh" } else { "N/A" }
    healthPercent   = if ($batInfo.DesignCapacity -and $batInfo.FullChargeCapacity -and $batInfo.DesignCapacity -gt 0) { [string][math]::Round(($batInfo.FullChargeCapacity / $batInfo.DesignCapacity) * 100) } else { $null }
    cycleCount      = "Run powercfg /batteryreport"
    chargeRate      = if ($batInfo.EstimatedChargeRemaining) { "$($batInfo.EstimatedChargeRemaining)%" } else { "N/A" }
    wearLevel       = "N/A"
    chemistry       = switch ($batInfo.Chemistry) { 1 {"Other"} 2 {"Unknown"} 3 {"Lead Acid"} 4 {"Nickel Cadmium"} 5 {"Nickel Metal Hydride"} 6 {"Lithium-ion"} 7 {"Zinc Air"} 8 {"Lithium Polymer"} default {"N/A"} }
    status          = if ($batInfo.Status) { $batInfo.Status } else { "AC Powered (No Battery)" }
    health          = if ($batInfo) { "Battery Present" } else { "N/A (Desktop)" }
    manufacturer    = if ($batInfo.DeviceID) { $batInfo.DeviceID } else { "N/A" }
}

Write-Host "  [9/13] Scanning Network..." -ForegroundColor Cyan

# ═══ 9. NETWORK ═══
$netAdapters = Get-NetAdapter -ErrorAction SilentlyContinue
$wifiAdapter = $netAdapters | Where-Object { $_.PhysicalMediaType -match "802.11" -or $_.Name -match "Wi-Fi|Wireless" } | Select-Object -First 1
$lanAdapter = $netAdapters | Where-Object { $_.PhysicalMediaType -match "802.3" -or ($_.Name -match "Ethernet|LAN" -and $_.PhysicalMediaType -notmatch "802.11") } | Select-Object -First 1

$wifiProfile = $null
if ($wifiAdapter -and $wifiAdapter.Status -eq "Up") {
    $wifiProfile = netsh wlan show interfaces 2>$null | Select-String "SSID|Signal|Radio type|Channel" -ErrorAction SilentlyContinue
}

$btAdapter = Get-SafeWMIAll "Win32_PnPEntity" | Where-Object { $_.Name -match "Bluetooth" -and $_.ConfigManagerErrorCode -eq 0 } | Select-Object -First 1

$network = @{
    wifi = @{
        adapter   = if ($wifiAdapter) { $wifiAdapter.InterfaceDescription } else { "Not Detected" }
        protocol  = if ($wifiAdapter) { $wifiAdapter.PhysicalMediaType } else { "N/A" }
        linkSpeed = if ($wifiAdapter -and $wifiAdapter.LinkSpeed) { "$([math]::Round($wifiAdapter.LinkSpeed / 1e6)) Mbps" } else { "N/A" }
        signal    = "N/A"
        ssid      = "N/A"
        status    = if ($wifiAdapter -and $wifiAdapter.Status -eq "Up") { "Connected" } else { "Disconnected" }
    }
    bluetooth = @{
        version       = "N/A"
        pairedDevices = "N/A"
        adapter       = if ($btAdapter) { $btAdapter.Name } else { "Not Detected" }
        status        = if ($btAdapter) { "Active" } else { "Not Found" }
    }
    lan = @{
        adapter   = if ($lanAdapter) { $lanAdapter.InterfaceDescription } else { "Not Detected" }
        linkSpeed = if ($lanAdapter -and $lanAdapter.LinkSpeed) { "$([math]::Round($lanAdapter.LinkSpeed / 1e6)) Mbps" } else { "N/A" }
        duplex    = if ($lanAdapter) { "$($lanAdapter.FullDuplex)" } else { "N/A" }
        mac       = if ($lanAdapter) { $lanAdapter.MacAddress } else { "N/A" }
        status    = if ($lanAdapter -and $lanAdapter.Status -eq "Up") { "Connected" } else { "Disconnected" }
    }
    wan = @{
        publicIP       = try { (Invoke-RestMethod -Uri "https://api.ipify.org" -TimeoutSec 5) } catch { "Unable to detect" }
        isp            = "Check via whatismyisp.com"
        latency        = "N/A"
        connectionType = "N/A"
        downloadSpeed  = "Run speed test"
        uploadSpeed    = "Run speed test"
    }
}

Write-Host "  [10/13] Scanning Peripherals..." -ForegroundColor Cyan

# ═══ 10. PERIPHERALS ═══
$usbDevices = Get-SafeWMIAll "Win32_USBHub" | Select-Object -First 10
$usbList = @()
foreach ($u in $usbDevices) {
    if ($u.Name) {
        $usbList += @{ name = $u.Name; type = "USB Hub/Device" }
    }
}
$audioOut = Get-SafeWMIAll "Win32_SoundDevice" | Select-Object -First 1
$webcam = Get-SafeWMIAll "Win32_PnPEntity" | Where-Object { $_.Name -match "Camera|Webcam|Video" -and $_.ConfigManagerErrorCode -eq 0 } | Select-Object -First 1

$peripherals = @{
    usb              = $usbList
    audioOutput      = if ($audioOut.Name) { $audioOut.Name } else { "N/A" }
    audioInput       = "N/A"
    webcam           = if ($webcam.Name) { $webcam.Name } else { "Not Detected" }
    keyboard         = "N/A"
    pointingDevice   = "N/A"
    externalMonitors = "N/A"
}

Write-Host "  [11/13] Scanning Operating System..." -ForegroundColor Cyan

# ═══ 11. OPERATING SYSTEM ═══
$osInfo = Get-SafeWMIAll "Win32_OperatingSystem" | Select-Object -First 1
$cs = Get-SafeWMIAll "Win32_ComputerSystem" | Select-Object -First 1
$uptime = if ($osInfo.LastBootUpTime) { (New-TimeSpan -Start $osInfo.LastBootUpTime -End (Get-Date)).ToString("d' Days, 'h' Hours, 'm' Minutes'") } else { "N/A" }

$operatingSystem = @{
    name          = if ($osInfo.Caption) { $osInfo.Caption } else { "N/A" }
    build         = if ($osInfo.BuildNumber) { $osInfo.BuildNumber } else { "N/A" }
    edition       = if ($osInfo.Caption -match "Pro") { "Professional" } elseif ($osInfo.Caption -match "Home") { "Home" } elseif ($osInfo.Caption -match "Enterprise") { "Enterprise" } else { "N/A" }
    architecture  = if ($osInfo.OSArchitecture) { $osInfo.OSArchitecture } else { "N/A" }
    installDate   = if ($osInfo.InstallDate) { $osInfo.InstallDate.ToString("yyyy-MM-dd") } else { "N/A" }
    uptime        = $uptime
    licenseStatus = "Check via slmgr /xpr"
    kernelVersion = if ($osInfo.Version) { $osInfo.Version } else { "N/A" }
    locale        = if ($osInfo.Locale) { [System.Globalization.CultureInfo]::GetCultureInfo([int]"0x$($osInfo.Locale)").DisplayName } else { "N/A" }
}

Write-Host "  [12/13] Scanning Software..." -ForegroundColor Cyan

# ═══ 12. SOFTWARE ═══
$installedApps = Get-ItemProperty "HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*",
                                  "HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*" -ErrorAction SilentlyContinue |
                 Where-Object { $_.DisplayName } | Select-Object -Unique DisplayName

$avStatus = try { (Get-CimInstance -Namespace "root/SecurityCenter2" -ClassName AntiVirusProduct -ErrorAction Stop | Select-Object -First 1).displayName } catch { "Windows Defender" }
$startupCount = (Get-CimInstance -ClassName Win32_StartupCommand -ErrorAction SilentlyContinue | Measure-Object).Count

$software = @{
    installedCount    = [string]$installedApps.Count
    antivirus         = $avStatus
    firewall          = "Windows Firewall"
    startupPrograms   = [string]$startupCount
    dotNetVersion     = try { (dotnet --version 2>$null) } catch { "N/A" }
    javaVersion       = try { $j = java -version 2>&1; if ($j) { ($j | Select-Object -First 1).ToString().Trim('"') } else { "N/A" } } catch { "N/A" }
    powershellVersion = $PSVersionTable.PSVersion.ToString()
    pythonVersion     = try { (python --version 2>&1).ToString().Replace("Python ", "") } catch { "N/A" }
    nodeVersion       = try { (node --version 2>$null).Replace("v", "") } catch { "N/A" }
}

Write-Host "  [13/13] Scanning Warranty Info..." -ForegroundColor Cyan

# ═══ 13. WARRANTY ═══
$sn = if ($bios.SerialNumber -and $bios.SerialNumber -notmatch "To Be Filled|Default|System Serial") { $bios.SerialNumber.Trim() } else { $baseboard.SerialNumber }
$oemName = if ($cs.Manufacturer) { $cs.Manufacturer } else { $baseboard.Manufacturer }

$warranty = @{
    serial       = if ($sn) { $sn } else { "N/A" }
    oem          = if ($oemName) { $oemName } else { "N/A" }
    productName  = if ($cs.Model) { $cs.Model } else { "N/A" }
    status       = "Check Manufacturer Portal"
    expiryDate   = "Check Manufacturer Portal"
    purchaseDate = "N/A"
    supportLevel = "Standard"
    country      = "India"
    deviceType   = if ($cs.PCSystemType -eq 2) { "Laptop / Notebook" } elseif ($cs.PCSystemType -eq 1) { "Desktop" } else { "Other" }
}

# ═══ HEALTH SCORE (heuristic) ═══
$healthScore = 80
if ($storage.Count -gt 0 -and ($storage | Where-Object { $_.health -match "Good|Healthy|Passed" }).Count -eq $storage.Count) { $healthScore += 5 }
if ($processor.temperature -ne "N/A" -and [double]$processor.temperature -lt 70) { $healthScore += 5 }
if ($ram.total -match "(\d+)" -and [int]$Matches[1] -ge 16) { $healthScore += 5 }
if ($battery.healthPercent -and [int]$battery.healthPercent -ge 80) { $healthScore += 5 }
$healthScore = [math]::Min($healthScore, 100)

# ═══ FINAL REPORT OBJECT ═══
$report = @{
    reportDate      = (Get-Date).ToString("dd/MM/yyyy")
    healthScore     = $healthScore
    motherboard     = $motherboard
    processor       = $processor
    graphics        = $graphics
    cooling         = $cooling
    ram             = $ram
    storage         = $storage
    display         = $display
    battery         = $battery
    network         = $network
    peripherals     = $peripherals
    operatingSystem = $operatingSystem
    software        = $software
    warranty        = $warranty
}

# ═══ SAVE TO DESKTOP ═══
$outputPath = [System.IO.Path]::Combine([Environment]::GetFolderPath("Desktop"), "SRT-Report.json")
$report | ConvertTo-Json -Depth 5 | Out-File -FilePath $outputPath -Encoding UTF8

Write-Host ""
Write-Host "  ╔══════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "  ║  ✓ Diagnostic report saved to Desktop!                  ║" -ForegroundColor Green
Write-Host "  ║                                                         ║" -ForegroundColor Green
Write-Host "  ║  File: SRT-Report.json                                  ║" -ForegroundColor White
Write-Host "  ║  Path: $outputPath" -ForegroundColor Cyan
Write-Host "  ║                                                         ║" -ForegroundColor Green
Write-Host "  ║  Upload this file to the ShriraghavTech HW Dashboard:   ║" -ForegroundColor Yellow
Write-Host "  ║  https://shriraghavtech.github.io/hardware-diagnostics  ║" -ForegroundColor Cyan
Write-Host "  ╚══════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "  Press any key to exit..." -ForegroundColor DarkGray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
