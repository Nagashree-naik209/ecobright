require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 5000;
const adminUsername = process.env.ADMIN_USERNAME || 'ecobright_admin';
const adminPassword = process.env.ADMIN_PASSWORD || 'change_this_strong_password';
const adminSessionToken = crypto.randomBytes(32).toString('hex');

const poolConfig = process.env.DATABASE_URL
  ? {
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    }
  : {
      host: process.env.PGHOST || 'localhost',
      port: Number(process.env.PGPORT) || 5432,
      database: process.env.PGDATABASE || 'ecobright',
      user: process.env.PGUSER || 'postgres',
      password: process.env.PGPASSWORD || undefined,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    };

const pool = new Pool(poolConfig);

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS feedback (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS calculations (
      id SERIAL PRIMARY KEY,
      width NUMERIC NOT NULL,
      length NUMERIC NOT NULL,
      height NUMERIC NOT NULL,
      usage_hours_per_day NUMERIC NOT NULL,
      room_usage_type TEXT,
      room_wall_color TEXT,
      sunlight TEXT,
      result JSONB NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
  `);
}

app.use(cors());
app.use(express.json());

function safeCompare(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';

  if (!token || !safeCompare(token, adminSessionToken)) {
    return res.status(401).json({ success: false, error: 'Admin login required.' });
  }

  next();
}

const usageLux = {
  bedroom: 150,
  living: 200,
  kitchen: 300,
  office: 400,
  study: 350
};

const wallFactor = {
  light: 0.9,
  medium: 1.0,
  dark: 1.2
};

const sunlightFactor = {
  high: 0.8,
  medium: 1.0,
  low: 1.25
};

function getColorCategory(color) {
  if (!color || typeof color !== 'string') return 'medium';
  const value = color.trim().toLowerCase();

  if (/white|ivory|beige|cream|light|yellow|pastel/.test(value)) {
    return 'light';
  }
  if (/black|navy|dark|brown|maroon|red|green|blue|purple|charcoal/.test(value)) {
    return 'dark';
  }
  return 'medium';
}

function getRecommendedBulbSpec(roomType) {
  const normalized = (roomType || '').trim().toLowerCase();
  const options = [];

  // Primary recommendation: LED smart bulb
  if (/kitchen|cooking|office|work|study/.test(normalized)) {
    options.push({
      bulbType: '900 lm LED smart bulb',
      formFactor: 'A19 or BR30',
      colorTemperature: '3000K neutral white',
      description: 'Use a smart LED bulb with good task lighting, preferably A19 or BR30 in neutral white.',
      efficiency: 'high'
    });
    options.push({
      bulbType: '900 lm LED bulb (non-smart)',
      formFactor: 'A19 or BR30',
      colorTemperature: '3000K neutral white',
      description: 'Energy-efficient LED bulb for task lighting without smart features.',
      efficiency: 'high'
    });
    options.push({
      bulbType: '13W CFL bulb',
      formFactor: 'Spiral',
      colorTemperature: '3000K neutral white',
      description: 'Compact fluorescent bulb as a cost-effective alternative.',
      efficiency: 'medium'
    });
  } else if (/bedroom|sleep|living|lounge|family/.test(normalized)) {
    options.push({
      bulbType: '900 lm LED smart bulb',
      formFactor: 'A19',
      colorTemperature: '2700K warm white',
      description: 'Use a warm white smart LED bulb in a standard A19 form factor for comfortable ambient lighting.',
      efficiency: 'high'
    });
    options.push({
      bulbType: '900 lm LED bulb (non-smart)',
      formFactor: 'A19',
      colorTemperature: '2700K warm white',
      description: 'Warm white LED bulb for cozy ambient lighting.',
      efficiency: 'high'
    });
    options.push({
      bulbType: '13W CFL bulb',
      formFactor: 'Spiral',
      colorTemperature: '2700K warm white',
      description: 'Compact fluorescent for warm, ambient lighting.',
      efficiency: 'medium'
    });
  } else if (/garage|storage|utility/.test(normalized)) {
    options.push({
      bulbType: '900 lm LED smart bulb',
      formFactor: 'BR30 or PAR30',
      colorTemperature: '3000K neutral white',
      description: 'Use a broad-beam smart LED bulb like BR30 or PAR30 for larger utility spaces.',
      efficiency: 'high'
    });
    options.push({
      bulbType: '900 lm LED bulb (non-smart)',
      formFactor: 'BR30 or PAR30',
      colorTemperature: '3000K neutral white',
      description: 'Broad-beam LED bulb for utility spaces.',
      efficiency: 'high'
    });
    options.push({
      bulbType: '18W CFL bulb',
      formFactor: 'Spiral or linear',
      colorTemperature: '3000K neutral white',
      description: 'Compact fluorescent for broad coverage in utility areas.',
      efficiency: 'medium'
    });
  } else {
    // Default
    options.push({
      bulbType: '900 lm LED smart bulb',
      formFactor: 'A19',
      colorTemperature: '3000K neutral white',
      description: 'Use a standard smart LED bulb (A19) with about 900 lumens for most room setups.',
      efficiency: 'high'
    });
    options.push({
      bulbType: '900 lm LED bulb (non-smart)',
      formFactor: 'A19',
      colorTemperature: '3000K neutral white',
      description: 'Standard LED bulb for general use.',
      efficiency: 'high'
    });
    options.push({
      bulbType: '13W CFL bulb',
      formFactor: 'Spiral',
      colorTemperature: '3000K neutral white',
      description: 'Compact fluorescent as an alternative.',
      efficiency: 'medium'
    });
  }

  return options;
}

function getPlacementRecommendations(roomType, width, length, requiredBulbs, roomShape) {
  const normalized = (roomType || '').trim().toLowerCase();
  const shape = (roomShape || '').trim().toLowerCase();
  const recommendations = [];

  const isIrregular = ['irregular', 'l-shaped', 'lshaped', 'irregular / l-shaped', 'other'].includes(shape);
  const isSquare = shape === 'square' || (!shape && Math.abs(width - length) / Math.max(width, length) < 0.2);
  const isRectangular = shape === 'rectangular' || (!shape && width !== length);

  if (requiredBulbs === 1) {
    recommendations.push({
      position: 'Center of the ceiling',
      description: 'Place the bulb in the center of the room for even light distribution.'
    });
  } else if (requiredBulbs === 2) {
    if (isSquare) {
      recommendations.push({
        position: 'Two bulbs in the center, spaced evenly',
        description: 'Place bulbs symmetrically in the center area for balanced coverage.'
      });
    } else if (isIrregular) {
      recommendations.push({
        position: 'Separate fixtures for each room zone',
        description: 'Use two fixtures placed in the main zones of the irregular room to reduce shadowed corners.'
      });
    } else {
      recommendations.push({
        position: 'One bulb per end of the longer wall',
        description: 'Position bulbs at each end of the longer dimension for optimal spread.'
      });
    }
  } else if (requiredBulbs >= 3) {
    recommendations.push({
      position: 'Center and corners of the room',
      description: 'Place one in the center and others in corners for comprehensive coverage.'
    });
    recommendations.push({
      position: 'Evenly spaced along the ceiling',
      description: 'Distribute bulbs uniformly across the ceiling for consistent lighting.'
    });

    if (isIrregular) {
      recommendations.push({
        position: 'Use multiple zones or wall fixtures',
        description: 'For irregular layouts, add wall-mounted lights or separate zones to fill uneven areas.'
      });
    }
  }

  // Room-specific advice
  if (/kitchen|cooking/.test(normalized)) {
    recommendations.push({
      position: 'Above work surfaces and counters',
      description: 'Focus lighting on task areas like countertops and sinks.'
    });
  } else if (/bedroom|sleep/.test(normalized)) {
    recommendations.push({
      position: 'Away from bed, towards seating areas',
      description: 'Avoid direct glare on sleeping areas; illuminate reading or seating spots.'
    });
  } else if (/office|study|work/.test(normalized)) {
    recommendations.push({
      position: 'Above desk or work surface',
      description: 'Direct light towards primary work areas for better productivity.'
    });
  } else if (/living|lounge|family/.test(normalized)) {
    recommendations.push({
      position: 'Center and above seating arrangements',
      description: 'Light the main gathering areas for comfortable socializing.'
    });
  }

  // General tips
  recommendations.push({
    position: 'Avoid direct eye level',
    description: 'Ensure bulbs are not at eye level to prevent glare and discomfort.'
  });

  return recommendations;
}

function calculateLighting(data) {
  const width = Number(data.width);
  const length = Number(data.length);
  const height = Number(data.height);
  const usageHoursPerDay = Number(data.usageHoursPerDay);
  const roomUsageType = data.roomUsageType || 'living';
  const roomWallColor = data.roomWallColor || 'white';
  const roomShape = data.roomShape || 'rectangular';
  const sunlight = data.sunlight || 'medium';

  if (!width || !length || !height || !usageHoursPerDay) {
    throw new Error('width, length, height and usageHoursPerDay are required and must be positive numbers.');
  }

  const area = width * length;
  const volume = area * height;

  const roomType = (roomUsageType || '').trim().toLowerCase();
  let baseLux = usageLux[roomType];

  if (!baseLux) {
    // Fallback heuristic for arbitrary names
    if (/bedroom|sleep/.test(roomType)) baseLux = 150;
    else if (/living|lounge|family/.test(roomType)) baseLux = 200;
    else if (/kitchen|cooking/.test(roomType)) baseLux = 300;
    else if (/office|work|study/.test(roomType)) baseLux = 400;
    else if (/garage|storage|utility/.test(roomType)) baseLux = 250;
    else baseLux = 220;
  }

  const colorCategory = getColorCategory(roomWallColor);
  const colorMul = wallFactor[colorCategory];
  const sunMul = sunlightFactor[sunlight] || sunlightFactor.medium;

  const targetLux = Math.round(baseLux * colorMul * sunMul);
  const recommendedLumens = Math.round(area * targetLux);

  const bulbLumen = 900;
  const requiredBulbs = Math.max(1, Math.ceil(recommendedLumens / bulbLumen));
  const singleBulbWatt = 12;
  const totalWattage = requiredBulbs * singleBulbWatt;

  const dailyKWh = (totalWattage * usageHoursPerDay) / 1000;
  const annualKWh = Number((dailyKWh * 365).toFixed(1));
  const costPerKWhInr = 8;
  const annualCost = Number((annualKWh * costPerKWhInr).toFixed(2));
  const bulbOptions = getRecommendedBulbSpec(roomUsageType);
  const placementRecommendations = getPlacementRecommendations(roomUsageType, width, length, requiredBulbs, roomShape);

  return {
    area,
    volume,
    targetLux,
    recommendedLumens,
    requiredBulbs,
    singleBulbWatt,
    totalWattage,
    annualEnergyKWh: annualKWh,
    annualCost,
    currency: 'INR',
    costPerKWh: costPerKWhInr,
    bulbOptions,
    placementRecommendations,
    roomUsageType,
    roomWallColor,
    roomShape,
    sunlight
  };
}

async function saveCalculation(payload, result) {
  await pool.query(
    `INSERT INTO calculations (
      width,
      length,
      height,
      usage_hours_per_day,
      room_usage_type,
      room_wall_color,
      sunlight,
      result
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      Number(payload.width),
      Number(payload.length),
      Number(payload.height),
      Number(payload.usageHoursPerDay),
      payload.roomUsageType || 'living',
      payload.roomWallColor || 'white',
      payload.sunlight || 'medium',
      result
    ]
  );
}

app.get('/', (req, res) => {
  res.send({ status: 'ok', message: 'EcoBright backend is running.' });
});

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, error: 'Username and password are required.' });
  }

  const validUsername = safeCompare(username.trim(), adminUsername);
  const validPassword = safeCompare(password, adminPassword);

  if (!validUsername || !validPassword) {
    return res.status(401).json({ success: false, error: 'Invalid admin username or password.' });
  }

  res.json({ success: true, token: adminSessionToken });
});

app.post('/api/feedback', async (req, res) => {
  const { name, message } = req.body;

  if (!name || !message) {
    return res.status(400).json({ success: false, error: 'Name and message are required.' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO feedback (name, message) VALUES ($1, $2) RETURNING id, created_at',
      [name.trim(), message.trim()]
    );

    res.json({ success: true, feedback: result.rows[0] });
  } catch (err) {
    console.error('Failed to save feedback:', err);
    res.status(500).json({ success: false, error: 'Failed to save feedback.' });
  }
});

app.get('/api/feedback', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, message, created_at FROM feedback ORDER BY created_at DESC'
    );
    res.json({ success: true, feedback: result.rows });
  } catch (err) {
    console.error('Failed to load feedback:', err);
    res.status(500).json({ success: false, error: 'Failed to load feedback.' });
  }
});

app.get('/api/calculation-history', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, width, length, height, usage_hours_per_day AS "usageHoursPerDay", 
        room_usage_type AS "roomUsageType", room_wall_color AS "roomWallColor", sunlight, result, created_at
      FROM calculations
      ORDER BY created_at DESC`
    );
    res.json({ success: true, history: result.rows });
  } catch (err) {
    console.error('Failed to load calculation history:', err);
    res.status(500).json({ success: false, error: 'Failed to load calculation history.' });
  }
});

app.post('/api/calculate', async (req, res) => {
  try {
    const payload = req.body;
    const result = calculateLighting(payload);
    await saveCalculation(payload, result);
    res.json({ success: true, result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`EcoBright backend listening on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });
