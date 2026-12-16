/* FWRD municipal platform — jurisdiction configuration. Demo fixtures only. */
window.FWRD_LAB_CONFIG = {
  jurisdiction: "Demo City",
  officeName: "Property Office",
  center: [39.712, -104.975],
  timeZone: "America/Denver",
  postalCode: "00001",
  districtCount: 26,
  // Replace these fictional fixture rows or supply a jurisdiction data adapter.
  // parcel ID, address, neighborhood, latitude, longitude, status, property type, lot area, asking price
  properties: [
['LAB000000001','101 Example Lane','North Park',39.735,-104.975,'available','Vacant Lot',4200,500],
['LAB000000002','202 Example Avenue','East Park',39.712,-104.945,'available','Vacant Lot',7100,1000],
['LAB000000003','303 Example Road','South Park',39.687,-104.975,'owner occupancy','Structure',5400,1500],
['LAB000000004','404 Example Court','West Park',39.712,-105.005,'structure rehabilitation','Structure',6200,1],
['LAB000000005','505 Example Lane','North Park',39.738,-104.978,'demolition pathway','Structure',6800,1],
['LAB000000006','606 Example Avenue','East Park',39.715,-104.948,'approved application','Vacant Lot',5200,1000]]
};
