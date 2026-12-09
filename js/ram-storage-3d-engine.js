/**
 * Shri Raghav Tech - 3D RAM & Storage Hardware Monitoring Engine
 * Photorealistic Three.js 3D Visual Indicators for RAM Modules, M.2 NVMe SSDs & SATA Drives
 * Real-Time Dynamic Fill Levels, Thermal Glow Heatmaps & Interactive Scene Background Controller
 */

(function(window) {
  'use strict';

  // --- Hardware Specifications Database ---
  const HARDWARE_INVENTORY = [
    {
      id: 1,
      category: 'ram',
      interfaceCategory: 'RAM',
      interfaceType: 'DDR5 288-Pin UDIMM (Direct Interleaved Bus)',
      interfaceSpeed: '6400 MT/s Physical Bus (48.0 GB/s per channel)',
      channelConfig: 'Dual-Channel Mode — Slot DIMM_A2 (Channel A, Subchannel 0/1, 1DPC)',
      channelTopology: '1DPC (1 DIMM Per Channel) Daisy-Chain, 64-bit wide (2x 32-bit subchannels)',
      name: 'Corsair Vengeance RGB DDR5',
      manufacturer: 'Corsair',
      serialNumber: 'CMH32GX5M2B6000C30',
      partNumber: 'CMH32GX5M2B6000C30K',
      capacityGB: 16,
      capacityLabel: '16 GB',
      speedMHz: 6000,
      speedLabel: '6000 MHz (XMP 3.0)',
      formFactor: 'DDR5 288-Pin UDIMM',
      slot: 'DIMM_A2 (Channel A)',
      timings: 'CL30-36-36-76',
      casTimings: 'CL30-36-36-76 (tRCD 36, tRP 36, tRAS 76, tRC 112, 1T)',
      voltage: '1.35 V',
      powerWatts: 4.6,
      powerLabel: '4.6 W (Active VDD 1.35V + VPP 1.8V)',
      powerIdleWatts: 0.8,
      powerMaxWatts: 6.2,
      latencyNs: 58.2,
      readLatency: '58.2 ns (CAS 30 cycles @ 6000 MT/s)',
      writeLatency: '54.6 ns',
      commandRate: '1T',
      temperatureC: 41,
      healthStatus: 'HEALTHY',
      healthPercent: 100,
      usagePercent: 54,
      lifespan: {
        tbwTotal: 'N/A (Volatile Solid-State DRAM)',
        tbwWritten: 'N/A',
        wearLeveling: '100% (No Wear Phenomenon)',
        spareBlocks: '100%',
        mtbfHours: '2,000,000 Hours (228 Years)',
        projectedLifeYears: '10+ Years (JEDEC Compliant)',
        eccStatus: 'On-Die ECC (ODECC) Active — 0 Bit-Flips',
        powerOnHours: '3,420 Hours (142 Days)',
        powerCycles: 384
      },
      smartAttributes: [
        { id: 'SPD 0x01', name: 'PMIC VIN Bulk Input Voltage', current: '4.98 V', threshold: '4.50 V - 5.50 V', raw: '0x1374', status: 'OK' },
        { id: 'SPD 0x02', name: 'PMIC VDD Core Voltage', current: '1.352 V', threshold: '1.100 V - 1.450 V', raw: '0x0548', status: 'OK' },
        { id: 'SPD 0x03', name: 'PMIC VDDQ I/O Buffer Voltage', current: '1.350 V', threshold: '1.100 V - 1.450 V', raw: '0x0546', status: 'OK' },
        { id: 'SPD 0x04', name: 'PMIC VPP Wordline Activation Voltage', current: '1.802 V', threshold: '1.700 V - 1.950 V', raw: '0x070A', status: 'OK' },
        { id: 'SPD 0x05', name: 'On-Die Thermal Sensor TS0', current: '41.2 °C', threshold: '85.0 °C Max', raw: '0x0294', status: 'OK' },
        { id: 'SPD 0x06', name: 'On-Die ECC Single-Bit Corrected Errors', current: '0 Errors', threshold: 'Max 100/day', raw: '0x0000', status: 'OPTIMAL' },
        { id: 'SPD 0x07', name: 'On-Die ECC Multi-Bit Uncorrectable Errors', current: '0 Errors', threshold: '0 Errors', raw: '0x0000', status: 'OPTIMAL' },
        { id: 'SPD 0x08', name: 'SPD Hub EEPROM CRC Integrity Check', current: 'Valid (0x9F4C)', threshold: 'Checksum Match', raw: '0x9F4C', status: 'PASS' },
        { id: 'SPD 0x09', name: 'PMIC High Current Over-Voltage Protection', current: 'Armed & Normal', threshold: 'Trip @ 1.55V', raw: '0x0001', status: 'ACTIVE' },
        { id: 'SPD 0x0A', name: 'Row Hammer Refresh (RHR) Mitigation', current: 'Active (2x Refresh)', threshold: 'Target Row Refresh', raw: '0x0002', status: 'OPTIMAL' }
      ]
    },
    {
      id: 2,
      category: 'ram',
      interfaceCategory: 'RAM',
      interfaceType: 'DDR5 288-Pin UDIMM (Direct Interleaved Bus)',
      interfaceSpeed: '6400 MT/s Physical Bus (48.0 GB/s per channel)',
      channelConfig: 'Dual-Channel Mode — Slot DIMM_B2 (Channel B, Subchannel 0/1, 1DPC)',
      channelTopology: '1DPC (1 DIMM Per Channel) Daisy-Chain, 64-bit wide (2x 32-bit subchannels)',
      name: 'Corsair Vengeance RGB DDR5',
      manufacturer: 'Corsair',
      serialNumber: 'CMH32GX5M2B6000C31',
      partNumber: 'CMH32GX5M2B6000C30K',
      capacityGB: 16,
      capacityLabel: '16 GB',
      speedMHz: 6000,
      speedLabel: '6000 MHz (XMP 3.0)',
      formFactor: 'DDR5 288-Pin UDIMM',
      slot: 'DIMM_B2 (Channel B)',
      timings: 'CL30-36-36-76',
      casTimings: 'CL30-36-36-76 (tRCD 36, tRP 36, tRAS 76, tRC 112, 1T)',
      voltage: '1.35 V',
      powerWatts: 4.8,
      powerLabel: '4.8 W (Active VDD 1.35V + VPP 1.8V)',
      powerIdleWatts: 0.8,
      powerMaxWatts: 6.2,
      latencyNs: 58.2,
      readLatency: '58.2 ns (CAS 30 cycles @ 6000 MT/s)',
      writeLatency: '54.6 ns',
      commandRate: '1T',
      temperatureC: 43,
      healthStatus: 'HEALTHY',
      healthPercent: 100,
      usagePercent: 54,
      lifespan: {
        tbwTotal: 'N/A (Volatile Solid-State DRAM)',
        tbwWritten: 'N/A',
        wearLeveling: '100% (No Wear Phenomenon)',
        spareBlocks: '100%',
        mtbfHours: '2,000,000 Hours (228 Years)',
        projectedLifeYears: '10+ Years (JEDEC Compliant)',
        eccStatus: 'On-Die ECC (ODECC) Active — 0 Bit-Flips',
        powerOnHours: '3,420 Hours (142 Days)',
        powerCycles: 384
      },
      smartAttributes: [
        { id: 'SPD 0x01', name: 'PMIC VIN Bulk Input Voltage', current: '4.97 V', threshold: '4.50 V - 5.50 V', raw: '0x136E', status: 'OK' },
        { id: 'SPD 0x02', name: 'PMIC VDD Core Voltage', current: '1.354 V', threshold: '1.100 V - 1.450 V', raw: '0x054A', status: 'OK' },
        { id: 'SPD 0x03', name: 'PMIC VDDQ I/O Buffer Voltage', current: '1.351 V', threshold: '1.100 V - 1.450 V', raw: '0x0547', status: 'OK' },
        { id: 'SPD 0x04', name: 'PMIC VPP Wordline Activation Voltage', current: '1.803 V', threshold: '1.700 V - 1.950 V', raw: '0x070B', status: 'OK' },
        { id: 'SPD 0x05', name: 'On-Die Thermal Sensor TS0', current: '43.1 °C', threshold: '85.0 °C Max', raw: '0x02AF', status: 'OK' },
        { id: 'SPD 0x06', name: 'On-Die ECC Single-Bit Corrected Errors', current: '0 Errors', threshold: 'Max 100/day', raw: '0x0000', status: 'OPTIMAL' },
        { id: 'SPD 0x07', name: 'On-Die ECC Multi-Bit Uncorrectable Errors', current: '0 Errors', threshold: '0 Errors', raw: '0x0000', status: 'OPTIMAL' },
        { id: 'SPD 0x08', name: 'SPD Hub EEPROM CRC Integrity Check', current: 'Valid (0x9E2A)', threshold: 'Checksum Match', raw: '0x9E2A', status: 'PASS' },
        { id: 'SPD 0x09', name: 'PMIC High Current Over-Voltage Protection', current: 'Armed & Normal', threshold: 'Trip @ 1.55V', raw: '0x0001', status: 'ACTIVE' },
        { id: 'SPD 0x0A', name: 'Row Hammer Refresh (RHR) Mitigation', current: 'Active (2x Refresh)', threshold: 'Target Row Refresh', raw: '0x0002', status: 'OPTIMAL' }
      ]
    },
    {
      id: 3,
      category: 'storage',
      interfaceCategory: 'NVMe',
      interfaceType: 'NVMe 2.0 (PCIe Gen 4.0 x4, M-Key 2280)',
      interfaceSpeed: 'PCIe 4.0 x4 @ 16.0 GT/s (64.0 Gbps theoretical duplex)',
      channelConfig: 'Direct CPU PCIe 4.0 Lanes (Dedicated x4 Bus, No Chipset Bottleneck)',
      channelTopology: 'Point-to-Point PCIe Gen 4x4 Controller Link, 64-bit Host Address Buffer',
      name: 'Samsung 990 PRO NVMe M.2 SSD',
      manufacturer: 'Samsung Electronics',
      serialNumber: 'S64ENF0W129845X',
      partNumber: 'MZ-V9P2T0B/AM',
      capacityGB: 2000,
      capacityLabel: '2000 GB (2.0 TB)',
      speedMHz: 7450, // Peak Sequential Read MB/s
      speedLabel: 'PCIe 4.0 x4 @ 7,450 MB/s (16.0 GT/s)',
      formFactor: 'M.2 2280 PCIe Gen 4x4',
      mountPoint: 'C: / NVMe_0 (System Boot)',
      powerWatts: 6.8,
      powerLabel: '6.8 W (Active Burst Read/Write 3.3V)',
      powerIdleWatts: 0.05,
      powerMaxWatts: 8.5,
      latencyNs: 22000,
      readLatency: '0.022 ms (22 µs) 4K QD1 Random Read',
      writeLatency: '0.016 ms (16 µs) 4K QD1 Random Write',
      seqLatency: '0.008 ms (8 µs) Sequential Read',
      temperatureC: 48,
      healthStatus: 'OPTIMAL (99% Good)',
      healthPercent: 99,
      usagePercent: 62,
      lifespan: {
        tbwTotal: '1,200 TBW',
        tbwWritten: '142 TBW (11.8% consumed)',
        tbwPercent: 11.8,
        wearLeveling: '99% endurance remaining (Raw count: 12)',
        spareBlocks: '100% Available Spare (Threshold: 10%)',
        mtbfHours: '1,500,000 Hours (171 Years)',
        projectedLifeYears: '8.6 Years at current write workload (18.4 GB/day)',
        powerOnHours: '3,420 Hours (142 Days)',
        powerCycles: 384,
        unsafeShutdowns: 2
      },
      smartAttributes: [
        { id: 'NVMe 0x00', name: 'Critical Warning Bitmask', current: '0x00 (Normal - No Error)', threshold: '0x00', raw: '0x00000000', status: 'OPTIMAL' },
        { id: 'NVMe 0x01', name: 'Composite Temperature', current: '48 °C (321 Kelvin)', threshold: '70 °C Thresh', raw: '0x0141', status: 'OK' },
        { id: 'NVMe 0x02', name: 'Available Spare Capacity', current: '100 % (Full Reserve)', threshold: '10 % Min', raw: '0x64', status: 'OPTIMAL' },
        { id: 'NVMe 0x03', name: 'Available Spare Threshold', current: '10 % Alert Trigger', threshold: '10 %', raw: '0x0A', status: 'OK' },
        { id: 'NVMe 0x04', name: 'Percentage Used (Wear Indicator)', current: '1 % Consumed (99% Good)', threshold: '100 % Life', raw: '0x01', status: 'HEALTHY' },
        { id: 'NVMe 0x05', name: 'Data Units Read (512K Sectors)', current: '295,480,120 Units (~151.2 TB)', threshold: 'N/A', raw: '0x11A235F8', status: 'OK' },
        { id: 'NVMe 0x06', name: 'Data Units Written (512K Sectors)', current: '277,344,000 Units (~142.0 TB)', threshold: '1,200 TBW', raw: '0x108DE000', status: 'OK' },
        { id: 'NVMe 0x07', name: 'Host Read Commands Processed', current: '1,842,512,980 Commands', threshold: 'N/A', raw: '0x6DD14C54', status: 'OK' },
        { id: 'NVMe 0x08', name: 'Host Write Commands Processed', current: '1,215,903,420 Commands', threshold: 'N/A', raw: '0x48792ABC', status: 'OK' },
        { id: 'NVMe 0x09', name: 'Controller Busy Time Accumulator', current: '1,420 Minutes (23.6 hrs)', threshold: 'N/A', raw: '0x058C', status: 'OK' },
        { id: 'NVMe 0x0A', name: 'Power Cycles Count', current: '384 Cycles', threshold: 'N/A', raw: '0x0180', status: 'OK' },
        { id: 'NVMe 0x0B', name: 'Power-On Hours Count', current: '3,420 Hours (142.5 Days)', threshold: '1,500,000 hrs MTBF', raw: '0x0D5C', status: 'OK' },
        { id: 'NVMe 0x0C', name: 'Unsafe Shutdowns Count', current: '2 Unexpected Losses', threshold: '0 Warnings', raw: '0x0002', status: 'OK' },
        { id: 'NVMe 0x0D', name: 'Media and Data Integrity Errors', current: '0 Errors (Clean)', threshold: '0 Errors', raw: '0x00000000', status: 'OPTIMAL' },
        { id: 'NVMe 0x0E', name: 'Number of Error Information Log Entries', current: '0 Entries', threshold: '0 Warnings', raw: '0x00000000', status: 'OPTIMAL' },
        { id: 'NVMe 0x0F', name: 'Warning Composite Temp Time (Min)', current: '0 Minutes (&gt;70°C)', threshold: '0 Min', raw: '0x0000', status: 'OPTIMAL' },
        { id: 'NVMe 0x10', name: 'Critical Composite Temp Time (Min)', current: '0 Minutes (&gt;80°C)', threshold: '0 Min', raw: '0x0000', status: 'OPTIMAL' }
      ]
    },
    {
      id: 4,
      category: 'storage',
      interfaceCategory: 'NVMe',
      interfaceType: 'NVMe 1.4 (PCIe Gen 4.0 x4, M-Key 2280)',
      interfaceSpeed: 'PCIe 4.0 x4 @ 16.0 GT/s (64.0 Gbps theoretical duplex)',
      channelConfig: 'Chipset Routed PCIe 4.0 Lanes (PCH High-Speed I/O Port 2)',
      channelTopology: 'Point-to-Point PCIe Gen 4x4 Controller Link with Game Mode 2.0 Prefetch',
      name: 'Western Digital Black SN850X',
      manufacturer: 'Western Digital',
      serialNumber: 'WDC-WDS100T2X0E-00',
      partNumber: 'WDS100T2X0E',
      capacityGB: 1000,
      capacityLabel: '1000 GB (1.0 TB)',
      speedMHz: 7300,
      speedLabel: 'PCIe 4.0 x4 @ 7,300 MB/s (16.0 GT/s)',
      formFactor: 'M.2 2280 PCIe Gen 4x4',
      mountPoint: 'D: / NVMe_1 (High-Speed Games)',
      powerWatts: 5.9,
      powerLabel: '5.9 W (Active Load 3.3V)',
      powerIdleWatts: 0.07,
      powerMaxWatts: 7.8,
      latencyNs: 25000,
      readLatency: '0.025 ms (25 µs) 4K QD1 Random Read',
      writeLatency: '0.019 ms (19 µs) 4K QD1 Random Write',
      seqLatency: '0.009 ms (9 µs) Sequential Read',
      temperatureC: 52,
      healthStatus: 'OPTIMAL (98% Good)',
      healthPercent: 98,
      usagePercent: 78,
      lifespan: {
        tbwTotal: '600 TBW',
        tbwWritten: '86 TBW (14.3% consumed)',
        tbwPercent: 14.3,
        wearLeveling: '98% endurance remaining (Raw count: 18)',
        spareBlocks: '100% Available Spare (Threshold: 10%)',
        mtbfHours: '1,750,000 Hours (199 Years)',
        projectedLifeYears: '6.8 Years at current write workload (14.2 GB/day)',
        powerOnHours: '2,180 Hours (90.8 Days)',
        powerCycles: 219,
        unsafeShutdowns: 1
      },
      smartAttributes: [
        { id: 'NVMe 0x00', name: 'Critical Warning Bitmask', current: '0x00 (Normal - No Error)', threshold: '0x00', raw: '0x00000000', status: 'OPTIMAL' },
        { id: 'NVMe 0x01', name: 'Composite Temperature', current: '52 °C (325 Kelvin)', threshold: '72 °C Thresh', raw: '0x0145', status: 'OK' },
        { id: 'NVMe 0x02', name: 'Available Spare Capacity', current: '100 % (Full Reserve)', threshold: '10 % Min', raw: '0x64', status: 'OPTIMAL' },
        { id: 'NVMe 0x03', name: 'Available Spare Threshold', current: '10 % Alert Trigger', threshold: '10 %', raw: '0x0A', status: 'OK' },
        { id: 'NVMe 0x04', name: 'Percentage Used (Wear Indicator)', current: '2 % Consumed (98% Good)', threshold: '100 % Life', raw: '0x02', status: 'HEALTHY' },
        { id: 'NVMe 0x05', name: 'Data Units Read (512K Sectors)', current: '184,200,400 Units (~94.3 TB)', threshold: 'N/A', raw: '0x0AFC5AB0', status: 'OK' },
        { id: 'NVMe 0x06', name: 'Data Units Written (512K Sectors)', current: '167,968,000 Units (~86.0 TB)', threshold: '600 TBW', raw: '0x0A030000', status: 'OK' },
        { id: 'NVMe 0x07', name: 'Host Read Commands Processed', current: '1,120,440,320 Commands', threshold: 'N/A', raw: '0x42C5D080', status: 'OK' },
        { id: 'NVMe 0x08', name: 'Host Write Commands Processed', current: '840,320,110 Commands', threshold: 'N/A', raw: '0x3216348E', status: 'OK' },
        { id: 'NVMe 0x09', name: 'Controller Busy Time Accumulator', current: '980 Minutes (16.3 hrs)', threshold: 'N/A', raw: '0x03D4', status: 'OK' },
        { id: 'NVMe 0x0A', name: 'Power Cycles Count', current: '219 Cycles', threshold: 'N/A', raw: '0x00DB', status: 'OK' },
        { id: 'NVMe 0x0B', name: 'Power-On Hours Count', current: '2,180 Hours (90.8 Days)', threshold: '1,750,000 hrs MTBF', raw: '0x0884', status: 'OK' },
        { id: 'NVMe 0x0C', name: 'Unsafe Shutdowns Count', current: '1 Unexpected Loss', threshold: '0 Warnings', raw: '0x0001', status: 'OK' },
        { id: 'NVMe 0x0D', name: 'Media and Data Integrity Errors', current: '0 Errors (Clean)', threshold: '0 Errors', raw: '0x00000000', status: 'OPTIMAL' },
        { id: 'NVMe 0x0E', name: 'Number of Error Information Log Entries', current: '0 Entries', threshold: '0 Warnings', raw: '0x00000000', status: 'OPTIMAL' },
        { id: 'NVMe 0x0F', name: 'Thermal Throttle Transition Count', current: '0 Transitions', threshold: '0 Throttles', raw: '0x0000', status: 'OPTIMAL' }
      ]
    },
    {
      id: 5,
      category: 'storage',
      interfaceCategory: 'SATA',
      interfaceType: 'SATA III 6.0 Gb/s (AHCI Mode, 2.5" 7mm SSD)',
      interfaceSpeed: 'Serial ATA Rev 3.0 @ 6.0 Gbps (600 MB/s SATA Bus Cap)',
      channelConfig: 'Intel PCH SATA Host Controller (Port 0 / Channel 0 AHCI Mode)',
      channelTopology: 'Legacy Serial ATA Point-to-Point Link with NCQ (Native Command Queuing, Depth 32)',
      name: 'Crucial MX500 SATA III SSD',
      manufacturer: 'Crucial / Micron Technology',
      serialNumber: 'CT2000MX500SSD1',
      partNumber: 'CT2000MX500SSD1-A',
      capacityGB: 2000,
      capacityLabel: '2000 GB (2.0 TB)',
      speedMHz: 560,
      speedLabel: 'SATA 6.0 Gb/s @ 560 MB/s',
      formFactor: '2.5" 7mm SATA SSD',
      mountPoint: 'E: / SATA_0 (Data & Media Archive)',
      powerWatts: 3.2,
      powerLabel: '3.2 W (Active Read/Write 5.0V)',
      powerIdleWatts: 0.10,
      powerMaxWatts: 4.5,
      latencyNs: 65000,
      readLatency: '0.065 ms (65 µs) 4K QD1 Random Read',
      writeLatency: '0.085 ms (85 µs) 4K QD1 Random Write',
      seqLatency: '0.035 ms (35 µs) Sequential Read',
      temperatureC: 35,
      healthStatus: 'HEALTHY (96% Good)',
      healthPercent: 96,
      usagePercent: 44,
      lifespan: {
        tbwTotal: '700 TBW',
        tbwWritten: '310 TBW (44.3% consumed)',
        tbwPercent: 44.3,
        wearLeveling: '96% endurance remaining (Raw count: 54)',
        spareBlocks: '98% Reserved Blocks Remaining',
        mtbfHours: '1,800,000 Hours (205 Years)',
        projectedLifeYears: '5.2 Years at current write workload (28.5 GB/day)',
        powerOnHours: '4,820 Hours (200.8 Days)',
        powerCycles: 512,
        unsafeShutdowns: 0
      },
      smartAttributes: [
        { id: 'ATA 01', name: 'Raw Read Error Rate', current: '100', threshold: '000', raw: '0x000000000000', status: 'OK' },
        { id: 'ATA 05', name: 'Reallocated Sectors Count', current: '100', threshold: '010', raw: '0 Sectors', status: 'OPTIMAL' },
        { id: 'ATA 09', name: 'Power-On Hours Count', current: '98', threshold: '000', raw: '4,820 Hours', status: 'OK' },
        { id: 'ATA 0C', name: 'Power Cycle Count', current: '99', threshold: '000', raw: '512 Cycles', status: 'OK' },
        { id: 'ATA B4', name: 'Unused Reserved NAND Blocks', current: '100', threshold: '000', raw: '2,048 Blocks', status: 'OPTIMAL' },
        { id: 'ATA B7', name: 'SATA Interface Downshift Count', current: '100', threshold: '000', raw: '0 (Full 6Gbps)', status: 'OPTIMAL' },
        { id: 'ATA B8', name: 'End-to-End Error Detection', current: '100', threshold: '000', raw: '0 Errors', status: 'OPTIMAL' },
        { id: 'ATA BB', name: 'Reported Uncorrectable Errors', current: '100', threshold: '000', raw: '0 Errors', status: 'OPTIMAL' },
        { id: 'ATA C7', name: 'UltraDMA CRC Error Count', current: '100', threshold: '000', raw: '0 Errors (Clean Cable)', status: 'OPTIMAL' },
        { id: 'ATA E7', name: 'SSD Drive Life Protection / Endurance', current: '96', threshold: '000', raw: '96% Remaining', status: 'HEALTHY' },
        { id: 'ATA F6', name: 'Total LBAs Written', current: '100', threshold: '000', raw: '650,119,680 LBAs (310 TBW)', status: 'OK' },
        { id: 'ATA F7', name: 'Host Flash Write Sector Count', current: '100', threshold: '000', raw: '712,440,112 Sectors', status: 'OK' }
      ]
    }
  ];

  class RamStorage3DEngine {
    constructor(containerElement, options = {}) {
      this.container = containerElement;
      this.currentBgColor = options.initialBgColor || '#0b0f19';
      this.ramUsagePercent = 54;
      this.storageUsagePercent = 65;
      this.isThermalAlert = false;
      this.alertTemperature = 78;

      this.scene = null;
      this.camera = null;
      this.renderer = null;
      this.controls = null;
      this.masterGroup = null;
      this.ramStick1 = null;
      this.ramStick2 = null;
      this.nvmeDrive1 = null;
      this.nvmeDrive2 = null;
      this.sataDrive = null;
      this.shadowPlane = null;
      this.ambientLight = null;
      this.keyLight = null;
      this.clock = new THREE.Clock();

      this.ramGlowMaterials = [];
      this.nvmeGlowMaterials = [];
      this.interactiveMeshes = [];
      this.raycaster = new THREE.Raycaster();
      this.mouse = new THREE.Vector2();

      this.onComponentSelected = null;

      this.initScene();
      this.buildMotherboardBench();
      this.buildRamModules();
      this.buildNvmeSSDs();
      this.buildSataDrive();
      this.setupEventListeners();

      this.animate = this.animate.bind(this);
      requestAnimationFrame(this.animate);
    }

    initScene() {
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(this.currentBgColor);

      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || 560;

      this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 1000);
      this.camera.position.set(0, 24, 28);

      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.25;
      this.container.appendChild(this.renderer.domElement);

      if (typeof THREE.OrbitControls !== 'undefined') {
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.06;
        this.controls.maxPolarAngle = Math.PI / 2.05;
        this.controls.minDistance = 12;
        this.controls.maxDistance = 65;
        this.controls.target.set(0, 2, 0);
      }

      // Studio Lighting
      this.ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
      this.scene.add(this.ambientLight);

      this.keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
      this.keyLight.position.set(16, 32, 22);
      this.keyLight.castShadow = true;
      const shadowMapSize = window.innerWidth < 768 ? 512 : 1024;
      this.keyLight.shadow.mapSize.width = shadowMapSize;
      this.keyLight.shadow.mapSize.height = shadowMapSize;
      this.keyLight.shadow.bias = -0.0004;
      this.scene.add(this.keyLight);

      const rimLight1 = new THREE.DirectionalLight(0x38bdf8, 0.75); // Cold Data Blue
      rimLight1.position.set(-25, 15, -15);
      this.scene.add(rimLight1);

      const rimLight2 = new THREE.DirectionalLight(0xef4444, 0.65); // Accent Crimson
      rimLight2.position.set(25, 12, -15);
      this.scene.add(rimLight2);

      // Shadow Floor Plane
      const shadowPlaneGeo = new THREE.PlaneGeometry(120, 120);
      const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.38 });
      this.shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
      this.shadowPlane.rotation.x = -Math.PI / 2;
      this.shadowPlane.position.y = -0.05;
      this.shadowPlane.receiveShadow = true;
      this.scene.add(this.shadowPlane);

      this.masterGroup = new THREE.Group();
      this.scene.add(this.masterGroup);

      window.addEventListener('resize', () => this.handleResize());
    }

    // Dynamic 3D Scene Background Controller
    setSceneBackground(colorHex) {
      this.currentBgColor = colorHex;
      if (!this.scene) return;

      if (!colorHex || colorHex === 'transparent') {
        this.scene.background = null;
        if (this.shadowPlane) this.shadowPlane.material.opacity = 0.35;
        if (this.ambientLight) this.ambientLight.intensity = 0.95;
      } else {
        const col = new THREE.Color(colorHex);
        this.scene.background = col;

        const lum = 0.299 * col.r + 0.587 * col.g + 0.114 * col.b;
        if (lum > 0.6) {
          if (this.shadowPlane) this.shadowPlane.material.opacity = 0.20;
          if (this.ambientLight) this.ambientLight.intensity = 1.05;
        } else {
          if (this.shadowPlane) this.shadowPlane.material.opacity = 0.42;
          if (this.ambientLight) this.ambientLight.intensity = 0.90;
        }
      }
    }

    handleResize() {
      if (!this.container || !this.camera || !this.renderer) return;
      const width = this.container.clientWidth;
      const height = this.container.clientHeight;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
    }

    // Build Test Bench Motherboard Tray
    buildMotherboardBench() {
      const pcbMat = new THREE.MeshStandardMaterial({
        color: 0x0f141c, // Stealth Matte Black PCB
        roughness: 0.55,
        metalness: 0.15
      });

      const traceMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37, // Gold plated copper circuit traces
        roughness: 0.3,
        metalness: 0.85
      });

      // Main tray base
      const trayGeo = new THREE.BoxGeometry(26, 0.4, 20);
      const trayMesh = new THREE.Mesh(trayGeo, pcbMat);
      trayMesh.position.set(0, 0.2, 0);
      trayMesh.receiveShadow = true;
      this.masterGroup.add(trayMesh);

      // Gold decorative circuit bus lines (shared geometry to minimize allocations)
      const lineGeo = new THREE.BoxGeometry(0.12, 0.05, 14);
      for (let i = -10; i <= 10; i += 2) {
        const lineMesh = new THREE.Mesh(lineGeo, traceMat);
        lineMesh.position.set(i, 0.42, 0);
        this.masterGroup.add(lineMesh);
      }
    }

    // Build 3D DDR5 RAM Modules with Interactive Fill Glow Gauge
    buildRamModules() {
      const ramGroup = new THREE.Group();
      ramGroup.position.set(-6.5, 0.4, 0);

      const pcbMat = new THREE.MeshStandardMaterial({
        color: 0x111317,
        roughness: 0.4,
        metalness: 0.2
      });

      const goldPinsMat = new THREE.MeshStandardMaterial({
        color: 0xffd700,
        roughness: 0.2,
        metalness: 0.95
      });

      const heatspreaderMat = new THREE.MeshStandardMaterial({
        color: 0x1e222b, // Anodized Gunmetal Aluminum
        roughness: 0.35,
        metalness: 0.85
      });

      const chipMat = new THREE.MeshStandardMaterial({
        color: 0x050608,
        roughness: 0.5,
        metalness: 0.1
      });

      // Shared Memory IC BGA Chip geometry
      const sharedChipGeo = new THREE.BoxGeometry(0.3, 1.1, 0.9);

      // Function to build a single DDR5 module
      const createDimmStick = (slotIndex, hardwareData) => {
        const dimm = new THREE.Group();
        dimm.position.set(slotIndex * 2.2, 0, 0);

        // 1. DIMM Motherboard Slot (Socket latch)
        const socketGeo = new THREE.BoxGeometry(0.85, 0.7, 13.8);
        const socketMesh = new THREE.Mesh(socketGeo, pcbMat);
        socketMesh.position.set(0, 0.35, 0);
        dimm.add(socketMesh);

        // 2. PCB substrate
        const pcbGeo = new THREE.BoxGeometry(0.14, 3.4, 13.2);
        const pcbMesh = new THREE.Mesh(pcbGeo, pcbMat);
        pcbMesh.position.set(0, 2.0, 0);
        pcbMesh.castShadow = true;
        dimm.add(pcbMesh);

        // Gold contact pins on bottom
        const pinsGeo = new THREE.BoxGeometry(0.16, 0.35, 12.8);
        const pinsMesh = new THREE.Mesh(pinsGeo, goldPinsMat);
        pinsMesh.position.set(0, 0.55, 0);
        dimm.add(pinsMesh);

        // 3. Memory IC BGA Chips (8 chips per side)
        for (let c = -5; c <= 5; c += 1.4) {
          const chipMesh = new THREE.Mesh(sharedChipGeo, chipMat);
          chipMesh.position.set(0, 1.8, c);
          dimm.add(chipMesh);
        }

        // 4. Aluminum Sculpted Heatspreader (Left & Right plates)
        const hsGeo = new THREE.BoxGeometry(0.45, 2.9, 13.0);
        const hsMesh = new THREE.Mesh(hsGeo, heatspreaderMat);
        hsMesh.position.set(0, 2.2, 0);
        hsMesh.castShadow = true;
        dimm.add(hsMesh);

        // 5. Interactive 3D RGB Fill Level Diffuser Bar (Top Bar)
        // Light bar changes color & length according to RAM fill capacity
        const diffuserGeo = new THREE.BoxGeometry(0.52, 0.45, 13.0);
        const diffuserMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: new THREE.Color(0x00f6ff),
          emissiveIntensity: 1.4,
          roughness: 0.15,
          metalness: 0.1
        });
        const diffuserMesh = new THREE.Mesh(diffuserGeo, diffuserMat);
        diffuserMesh.position.set(0, 3.8, 0);
        dimm.add(diffuserMesh);
        this.ramGlowMaterials.push({ mat: diffuserMat, hardware: hardwareData });

        // Component interactive click binding
        hsMesh.userData = { hardware: hardwareData };
        diffuserMesh.userData = { hardware: hardwareData };
        this.interactiveMeshes.push(hsMesh, diffuserMesh);

        return dimm;
      };

      this.ramStick1 = createDimmStick(-0.5, HARDWARE_INVENTORY[0]);
      this.ramStick2 = createDimmStick(0.5, HARDWARE_INVENTORY[1]);
      ramGroup.add(this.ramStick1);
      ramGroup.add(this.ramStick2);
      this.masterGroup.add(ramGroup);
    }

    // Build 3D M.2 NVMe PCIe Solid State Drives with Finned Heatsink & Activity LED
    buildNvmeSSDs() {
      const ssdGroup = new THREE.Group();
      ssdGroup.position.set(3.5, 0.4, -3.0);

      const pcbMat = new THREE.MeshStandardMaterial({
        color: 0x091410, // Matte forest black PCB
        roughness: 0.45,
        metalness: 0.2
      });

      const goldConnectorMat = new THREE.MeshStandardMaterial({
        color: 0xffd700,
        roughness: 0.25,
        metalness: 0.95
      });

      const heatsinkMat = new THREE.MeshStandardMaterial({
        color: 0x1f242d, // Dark titanium heatsink
        roughness: 0.3,
        metalness: 0.85
      });

      const controllerMat = new THREE.MeshStandardMaterial({
        color: 0xc0c5ce, // Silver nickel-coated PCIe controller
        roughness: 0.2,
        metalness: 0.9
      });

      const sharedFinGeo = new THREE.BoxGeometry(0.18, 0.25, 2.0);

      const createNvmeDrive = (zOffset, hardwareData) => {
        const drive = new THREE.Group();
        drive.position.set(0, 0, zOffset);

        // M.2 2280 PCB (22mm x 80mm scaled)
        const pcbGeo = new THREE.BoxGeometry(7.6, 0.12, 2.2);
        const pcbMesh = new THREE.Mesh(pcbGeo, pcbMat);
        pcbMesh.position.set(0, 0.2, 0);
        pcbMesh.castShadow = true;
        drive.add(pcbMesh);

        // M-Key Gold connector fingers
        const connGeo = new THREE.BoxGeometry(0.8, 0.14, 2.1);
        const connMesh = new THREE.Mesh(connGeo, goldConnectorMat);
        connMesh.position.set(-3.6, 0.2, 0);
        drive.add(connMesh);

        // PCIe Controller chip
        const ctrlGeo = new THREE.BoxGeometry(1.2, 0.2, 1.2);
        const ctrlMesh = new THREE.Mesh(ctrlGeo, controllerMat);
        ctrlMesh.position.set(-2.0, 0.3, 0);
        drive.add(ctrlMesh);

        // Finned Aluminum Thermal Heatsink
        const hsGeo = new THREE.BoxGeometry(5.8, 0.45, 2.1);
        const hsMesh = new THREE.Mesh(hsGeo, heatsinkMat);
        hsMesh.position.set(0.6, 0.45, 0);
        hsMesh.castShadow = true;
        drive.add(hsMesh);

        // Cooling fins on heatsink
        for (let f = -2.4; f <= 3.2; f += 0.8) {
          const finMesh = new THREE.Mesh(sharedFinGeo, heatsinkMat);
          finMesh.position.set(f, 0.75, 0);
          drive.add(finMesh);
        }

        // Real-Time Capacity & Thermal Glow Indicator Bar
        const barGeo = new THREE.BoxGeometry(5.4, 0.08, 0.25);
        const barMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: new THREE.Color(0x10b981), // Emerald green for healthy drive
          emissiveIntensity: 1.3,
          roughness: 0.2
        });
        const barMesh = new THREE.Mesh(barGeo, barMat);
        barMesh.position.set(0.6, 0.72, 0.8);
        drive.add(barMesh);
        this.nvmeGlowMaterials.push({ mat: barMat, hardware: hardwareData });

        // Blinking I/O Activity LED
        const ledGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.1, 12);
        const ledMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
        const ledMesh = new THREE.Mesh(ledGeo, ledMat);
        ledMesh.position.set(-3.0, 0.32, 0.8);
        drive.add(ledMesh);

        // Interactive click registration
        hsMesh.userData = { hardware: hardwareData };
        barMesh.userData = { hardware: hardwareData };
        this.interactiveMeshes.push(hsMesh, barMesh);

        return drive;
      };

      this.nvmeDrive1 = createNvmeDrive(0, HARDWARE_INVENTORY[2]);
      this.nvmeDrive2 = createNvmeDrive(3.5, HARDWARE_INVENTORY[3]);
      ssdGroup.add(this.nvmeDrive1);
      ssdGroup.add(this.nvmeDrive2);
      this.masterGroup.add(ssdGroup);
    }

    // Build 3D 2.5" SATA SSD Enclosure
    buildSataDrive() {
      const sataGroup = new THREE.Group();
      sataGroup.position.set(3.5, 0.4, 4.2);

      const caseMat = new THREE.MeshStandardMaterial({
        color: 0x1e2430, // Brushed metal case
        roughness: 0.35,
        metalness: 0.8
      });

      const labelMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.6
      });

      // 2.5" Casing (100mm x 70mm scaled)
      const caseGeo = new THREE.BoxGeometry(6.5, 0.7, 4.5);
      const caseMesh = new THREE.Mesh(caseGeo, caseMat);
      caseMesh.position.set(0, 0.35, 0);
      caseMesh.castShadow = true;
      sataGroup.add(caseMesh);

      // Drive Label
      const labelGeo = new THREE.BoxGeometry(5.2, 0.02, 3.6);
      const labelMesh = new THREE.Mesh(labelGeo, labelMat);
      labelMesh.position.set(0, 0.72, 0);
      sataGroup.add(labelMesh);

      // Gold SATA Power & Data Connector Pins
      const pinGeo = new THREE.BoxGeometry(0.3, 0.3, 2.4);
      const pinMat = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.95 });
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      pinMesh.position.set(-3.3, 0.3, 0);
      sataGroup.add(pinMesh);

      // Activity Pulse LED
      const ledGeo = new THREE.SphereGeometry(0.12, 12, 12);
      const ledMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
      const ledMesh = new THREE.Mesh(ledGeo, ledMat);
      ledMesh.position.set(2.8, 0.74, -1.8);
      sataGroup.add(ledMesh);

      caseMesh.userData = { hardware: HARDWARE_INVENTORY[4] };
      labelMesh.userData = { hardware: HARDWARE_INVENTORY[4] };
      this.interactiveMeshes.push(caseMesh, labelMesh);

      this.sataDrive = sataGroup;
      this.masterGroup.add(sataGroup);
    }

    // Camera View Presets
    setCameraView(viewKey) {
      if (!this.controls || !this.camera) return;

      const duration = 800;
      const startPos = this.camera.position.clone();
      let targetPos = new THREE.Vector3(0, 24, 28);
      let targetLook = new THREE.Vector3(0, 2, 0);

      switch (viewKey) {
        case 'overview':
          targetPos = new THREE.Vector3(0, 22, 26);
          targetLook = new THREE.Vector3(0, 2, 0);
          break;
        case 'ram':
          targetPos = new THREE.Vector3(-6.5, 12, 14);
          targetLook = new THREE.Vector3(-6.5, 2.5, 0);
          break;
        case 'nvme':
          targetPos = new THREE.Vector3(3.5, 11, 11);
          targetLook = new THREE.Vector3(3.5, 1.5, -1.5);
          break;
        case 'sata':
          targetPos = new THREE.Vector3(3.5, 10, 15);
          targetLook = new THREE.Vector3(3.5, 1.2, 4.2);
          break;
        case 'thermal':
          targetPos = new THREE.Vector3(0, 28, 6);
          targetLook = new THREE.Vector3(0, 1.5, 0);
          break;
      }

      const startTime = performance.now();
      const animateCamera = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 0.5 - Math.cos(progress * Math.PI) / 2;

        this.camera.position.lerpVectors(startPos, targetPos, ease);
        this.controls.target.lerp(targetLook, ease);
        this.controls.update();

        if (progress < 1) requestAnimationFrame(animateCamera);
      };
      requestAnimationFrame(animateCamera);
    }

    // Simulate High Temperature or Health Alert
    setThermalAlert(isActive, tempVal = 78) {
      this.isThermalAlert = isActive;
      this.alertTemperature = tempVal;
    }

    // Interactive Raycaster Click Selection
    setupEventListeners() {
      if (!this.container) return;

      this.container.addEventListener('click', (e) => {
        const rect = this.container.getBoundingClientRect();
        this.mouse.x = ((e.clientX - rect.left) / this.container.clientWidth) * 2 - 1;
        this.mouse.y = -((e.clientY - rect.top) / this.container.clientHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.interactiveMeshes);

        if (intersects.length > 0) {
          const hit = intersects[0].object;
          if (hit.userData && hit.userData.hardware && this.onComponentSelected) {
            this.onComponentSelected(hit.userData.hardware);
          }
        }
      });
    }

    animate() {
      requestAnimationFrame(this.animate);
      if (document.hidden) return;

      const elapsed = this.clock.getElapsedTime();
      if (this.controls) this.controls.update();

      // Dynamic RGB Wave / Temperature Shift on RAM Light Bars
      this.ramGlowMaterials.forEach((entry, idx) => {
        if (this.isThermalAlert) {
          // Warning Flashing Red
          const flash = Math.sin(elapsed * 6.0) > 0 ? 1.0 : 0.3;
          entry.mat.emissive.setRGB(1.0 * flash, 0.1, 0.1);
          entry.mat.emissiveIntensity = 1.8 * flash;
        } else {
          // Normal High-Speed Dual-Channel Wave
          const hue = (elapsed * 0.25 + idx * 0.3) % 1;
          entry.mat.emissive.setHSL(hue, 1.0, 0.55);
          entry.mat.emissiveIntensity = 1.35;
        }
      });

      // NVMe Drive Heatmap & Activity Pulse
      this.nvmeGlowMaterials.forEach((entry, idx) => {
        if (this.isThermalAlert) {
          entry.mat.emissive.setRGB(0.95, 0.2, 0.05); // High thermal orange-red
          entry.mat.emissiveIntensity = 1.6;
        } else {
          const pulse = 0.8 + 0.3 * Math.sin(elapsed * 3.5 + idx);
          entry.mat.emissive.setRGB(0.06, 0.72 * pulse, 0.5); // Healthy emerald
          entry.mat.emissiveIntensity = 1.2 * pulse;
        }
      });

      this.renderer.render(this.scene, this.camera);
    }
  }

  // Export globally
  window.RamStorage3DEngine = RamStorage3DEngine;
  window.HARDWARE_INVENTORY = HARDWARE_INVENTORY;

})(window);
