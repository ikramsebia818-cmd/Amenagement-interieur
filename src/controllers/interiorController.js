const calculationService = require('../services/calculationService');
const materialCatalog = require('../services/materialCatalogService');
const { validateCalculationRequest } = require('../utils/validators');

class InteriorController {
  
  async getCategories(req, res) {
    try {
      const categories = {
        placards: { name: 'Placards', icon: '📦', description: 'Armoires et rangements' },
        sanitaire: { name: 'Sanitaire', icon: '🚽', description: 'Équipements sanitaires' },
        cuisine: { name: 'Cuisine', icon: '🍳', description: 'Aménagement de cuisine' }
      };
      res.json({ success: true, data: categories });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
  
  async getMaterialsByCategory(req, res) {
    try {
      const { category } = req.params;
      const materials = materialCatalog.getAllMaterialsByCategory(category);
      if (!materials) {
        return res.status(404).json({ success: false, error: 'Catégorie non trouvée' });
      }
      res.json({ success: true, data: materials });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
  
  async getPriceRange(req, res) {
    try {
      const { category, subcategory, type } = req.params;
      const priceRange = materialCatalog.getPriceRange(category, subcategory, type);
      if (!priceRange) {
        return res.status(404).json({ success: false, error: 'Matériau non trouvé' });
      }
      res.json({ success: true, data: priceRange });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
  
  async calculateEstimation(req, res) {
    try {
      const { category, dimensions, materialType, quality, options } = req.body;
      
      const validationError = validateCalculationRequest(req.body);
      if (validationError) {
        return res.status(400).json({ success: false, error: validationError });
      }
      
      const estimation = await calculationService.calculateEstimation(
        category, dimensions, materialType, quality, options || {}
      );
      
      const summary = calculationService.generateSummary(estimation);
      res.json(summary);
      
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
  
  async exportEstimation(req, res) {
    try {
      const { estimationId } = req.params;
      res.json({ 
        success: true, 
        message: 'Export PDF/Excel en développement',
        data: { estimationId, downloadUrl: `/exports/${estimationId}.pdf` }
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = new InteriorController();