const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// fee structure - can be updated anytime
const TOLL_FEES = {
  Car: 5.0,
  Motorcycle: 2.0,
  Truck: 10.0,
};

// govt vehicles don't pay, everyone else pays based on type
function calculateFee(vehicleType, isOfficial = false) {
  if (isOfficial) return 0.0;
  return TOLL_FEES[vehicleType] ?? 5.0;
}

// some dummy data to start with so the UI doesn't look empty
let tollLogs = [
  {
    id: uuidv4(),
    licensePlate: 'MH12AB1234',
    vehicleType: 'Car',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    tollFee: 5.0,
    status: 'Paid',
    isOfficial: false,
    flagged: false,
  },
  {
    id: uuidv4(),
    licensePlate: 'DL9CX5678',
    vehicleType: 'Truck',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    tollFee: 10.0,
    status: 'Pending',
    isOfficial: false,
    flagged: false,
  },
  {
    id: uuidv4(),
    licensePlate: 'GJ5TZ9900',
    vehicleType: 'Motorcycle',
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    tollFee: 2.0,
    status: 'Paid',
    isOfficial: false,
    flagged: false,
  },
  {
    id: uuidv4(),
    licensePlate: 'GOV00001',
    vehicleType: 'Car',
    timestamp: new Date(Date.now() - 900000).toISOString(),
    tollFee: 0.0,
    status: 'Paid',
    isOfficial: true,
    flagged: false,
  },
  {
    id: uuidv4(),
    licensePlate: 'KA04MN3322',
    vehicleType: 'Truck',
    timestamp: new Date(Date.now() - 5400000).toISOString(),
    tollFee: 10.0,
    status: 'Violation',
    isOfficial: false,
    flagged: true,
  },
];

// get all logs, sorted newest first
app.get('/logs', (req, res) => {
  res.json({
    success: true,
    data: tollLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
    total: tollLogs.length,
  });
});

// get a single log by id
app.get('/logs/:id', (req, res) => {
  const log = tollLogs.find((l) => l.id === req.params.id);
  if (!log) return res.status(404).json({ success: false, message: 'Record not found' });
  res.json({ success: true, data: log });
});

// add a new vehicle entry, fee gets calculated here automatically
app.post('/logs', (req, res) => {
  const { licensePlate, vehicleType, isOfficial = false, status = 'Pending' } = req.body;

  if (!licensePlate || !vehicleType) {
    return res.status(400).json({
      success: false,
      message: 'licensePlate and vehicleType are required',
    });
  }

  if (!['Car', 'Truck', 'Motorcycle'].includes(vehicleType)) {
    return res.status(400).json({
      success: false,
      message: 'vehicleType must be Car, Truck, or Motorcycle',
    });
  }

  const newLog = {
    id: uuidv4(),
    licensePlate: licensePlate.toUpperCase(),
    vehicleType,
    timestamp: new Date().toISOString(),
    tollFee: calculateFee(vehicleType, isOfficial),
    status,
    isOfficial,
    flagged: false,
  };

  tollLogs.push(newLog);
  res.status(201).json({ success: true, data: newLog });
});

// update status or flag on an existing record
app.put('/logs/:id', (req, res) => {
  const index = tollLogs.findIndex((l) => l.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Record not found' });

  const { status, flagged } = req.body;
  if (status !== undefined) tollLogs[index].status = status;
  if (flagged !== undefined) tollLogs[index].flagged = flagged;

  res.json({ success: true, data: tollLogs[index] });
});

// delete a record
app.delete('/logs/:id', (req, res) => {
  const index = tollLogs.findIndex((l) => l.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Record not found' });

  tollLogs.splice(index, 1);
  res.json({ success: true, message: 'Record deleted' });
});

app.listen(PORT, () => {
  console.log(`server started on http://localhost:${PORT}`);
});
