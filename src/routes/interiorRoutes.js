const express = require('express');
const router = express.Router();
const interiorController = require('../controllers/interiorController');

/**
 * @swagger
 * /api/interior/categories:
 *   get:
 *     summary: Récupérer toutes les catégories
 *     tags: [Aménagement Intérieur]
 *     responses:
 *       200:
 *         description: Succès
 */
router.get('/categories', interiorController.getCategories);

/**
 * @swagger
 * /api/interior/materials/{category}:
 *   get:
 *     summary: Récupérer les matériaux par catégorie
 *     tags: [Aménagement Intérieur]
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema:
 *           type: string
 *           enum: [placards, sanitaire, cuisine]
 *     responses:
 *       200:
 *         description: Liste des matériaux
 */
router.get('/materials/:category', interiorController.getMaterialsByCategory);

/**
 * @swagger
 * /api/interior/price/{category}/{subcategory}/{type}:
 *   get:
 *     summary: Récupérer la fourchette de prix
 *     tags: [Aménagement Intérieur]
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema: { type: string }
 *       - in: path
 *         name: subcategory
 *         required: true
 *         schema: { type: string }
 *       - in: path
 *         name: type
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Fourchette de prix
 */
router.get('/price/:category/:subcategory/:type', interiorController.getPriceRange);

/**
 * @swagger
 * /api/interior/calculate:
 *   post:
 *     summary: Calculer une estimation
 *     tags: [Aménagement Intérieur]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CalculationRequest'
 *     responses:
 *       200:
 *         description: Résultat de l'estimation
 */
router.post('/calculate', interiorController.calculateEstimation);

/**
 * @swagger
 * /api/interior/export/{estimationId}:
 *   get:
 *     summary: Exporter une estimation
 *     tags: [Aménagement Intérieur]
 *     parameters:
 *       - in: path
 *         name: estimationId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Fichier d'export
 */
router.get('/export/:estimationId', interiorController.exportEstimation);

module.exports = router;