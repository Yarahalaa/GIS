// SAMPLE DATA: coordinates are approximate real locations; salinity, wells and statuses are illustrative.
const OASES = [
  { name:"Kharga",   center_coords:[25.45,30.55], area_feddans:52000, active_wells:310, avg_salinity_ppm:1900, health_status:"Warning",  summary_note:"Rising salinity in the south; older wells losing pressure." },
  { name:"Dakhla",   center_coords:[25.50,29.00], area_feddans:68000, active_wells:420, avg_salinity_ppm:780,  health_status:"Healthy",  summary_note:"Good water quality and the largest farmed area of the five." },
  { name:"Farafra",  center_coords:[27.06,27.97], area_feddans:24000, active_wells:140, avg_salinity_ppm:1100, health_status:"Healthy",  summary_note:"Small, stable oasis with growing olive and organic farming." },
  { name:"Bahariya", center_coords:[28.35,28.87], area_feddans:31000, active_wells:230, avg_salinity_ppm:2300, health_status:"Critical", summary_note:"Heavy pumping is lowering the water table; iron-rich water." },
  { name:"Siwa",     center_coords:[29.20,25.52], area_feddans:36000, active_wells:260, avg_salinity_ppm:3400, health_status:"Warning",  summary_note:"Saline drainage lakes; date and olive groves dominate." }
];
const WELLS = [
  { well_name:"Kharga W-01",   oasis:"Kharga",   coords:[25.43,30.52], status:"Active",            depth_m:420, irrigation_system:"Pivot",         current_crop:"Wheat" },
  { well_name:"Kharga W-07",   oasis:"Kharga",   coords:[25.38,30.60], status:"High Salinity",     depth_m:380, irrigation_system:"Drip",          current_crop:"Date Palms" },
  { well_name:"Kharga W-12",   oasis:"Kharga",   coords:[25.50,30.48], status:"Needs Maintenance", depth_m:450, irrigation_system:"Flood - Banned",current_crop:"Alfalfa" },
  { well_name:"Dakhla W-03",   oasis:"Dakhla",   coords:[25.48,28.95], status:"Active",            depth_m:310, irrigation_system:"Drip",          current_crop:"Wheat" },
  { well_name:"Dakhla W-09",   oasis:"Dakhla",   coords:[25.55,29.05], status:"Active",            depth_m:340, irrigation_system:"Pivot",         current_crop:"Faba Beans" },
  { well_name:"Farafra W-02",  oasis:"Farafra",  coords:[27.05,27.95], status:"Active",            depth_m:290, irrigation_system:"Drip",          current_crop:"Olives" },
  { well_name:"Farafra W-05",  oasis:"Farafra",  coords:[27.10,28.02], status:"Active",            depth_m:300, irrigation_system:"Drip",          current_crop:"Medicinal Herbs" },
  { well_name:"Bahariya W-04", oasis:"Bahariya", coords:[28.33,28.85], status:"Needs Maintenance", depth_m:260, irrigation_system:"Flood - Banned",current_crop:"Date Palms" },
  { well_name:"Bahariya W-08", oasis:"Bahariya", coords:[28.40,28.92], status:"High Salinity",     depth_m:240, irrigation_system:"Drip",          current_crop:"Olives" },
  { well_name:"Bahariya W-11", oasis:"Bahariya", coords:[28.30,28.80], status:"Needs Maintenance", depth_m:275, irrigation_system:"Pivot",         current_crop:"Wheat" },
  { well_name:"Siwa W-01",     oasis:"Siwa",     coords:[29.20,25.50], status:"High Salinity",     depth_m:120, irrigation_system:"Drip",          current_crop:"Date Palms" },
  { well_name:"Siwa W-06",     oasis:"Siwa",     coords:[29.15,25.58], status:"Active",            depth_m:140, irrigation_system:"Drip",          current_crop:"Olives" },
  { well_name:"Siwa W-10",     oasis:"Siwa",     coords:[29.26,25.45], status:"High Salinity",     depth_m:110, irrigation_system:"Flood - Banned",current_crop:"Date Palms" }
];
