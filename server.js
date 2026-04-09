const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const interiorRoutes = require('./src/routes/interiorRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'QuantiConstruct - Aménagement Intérieur API',
      version: '1.0.0',
      description: 'API pour le calcul des surfaces et estimations d\'aménagement intérieur',
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Development server',
      },
    ],
    components: {
      schemas: {
        MaterialEstimation: {
          type: 'object',
          properties: {
            materialId: { type: 'string' },
            category: { type: 'string' },
            subcategory: { type: 'string' },
            materialType: { type: 'string' },
            quantity: { type: 'number' },
            unit: { type: 'string' },
            unitPrice: { type: 'number' },
            subTotal: { type: 'number' },
            wasteFactor: { type: 'number' },
            finalTotal: { type: 'number' }
          }
        },
        CalculationRequest: {
          type: 'object',
          required: ['category', 'dimensions', 'materialType'],
          properties: {
            category: { 
              type: 'string', 
              enum: ['placards', 'sanitaire', 'cuisine'],
              example: 'cuisine'
            },
            dimensions: {
              type: 'object',
              required: ['length'],
              properties: {
                length: { type: 'number', example: 4.0, description: 'Longueur en mètres' },
                width: { type: 'number', example: 0.6, description: 'Largeur en mètres' },
                height: { type: 'number', example: 2.5, description: 'Hauteur en mètres' },
                quantity: { type: 'integer', example: 1, description: 'Quantité' }
              }
            },
            materialType: { type: 'string', example: 'planTravail' },
            quality: { type: 'string', enum: ['standard', 'luxe', 'design'], example: 'luxe' },
            openings: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  type: { type: 'string', example: 'porte' },
                  length: { type: 'number', example: 0.9 },
                  width: { type: 'number', example: 2.1 },
                  count: { type: 'integer', example: 1 }
                }
              }
            }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/interior', interiorRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', module: 'Aménagement Intérieur', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`🚀 Aménagement Intérieur module running on port ${PORT}`);
  console.log(`📚 Swagger docs available at http://localhost:${PORT}/api-docs`);
});