const { v4: uuidv4 } = require('uuid');
const materialCatalog = require('./materialCatalogService');

class CalculationService {
  
  async calculateEstimation(category, dimensions, materialType, quality, options = {}) {
    const { openings = [] } = options;
    const quantity = dimensions.quantity || 1;
    
    // Chercher le matériau
    let material = null;
    let subcategory = '';
    
    if (category === 'cuisine') {
      if (materialType === 'planTravail') {
        subcategory = 'planTravail';
        material = materialCatalog.getMaterial('cuisine', 'planTravail', quality);
      } else if (materialType === 'meuble') {
        subcategory = 'meuble';
        material = materialCatalog.getMaterial('cuisine', 'meuble', quality === 'aluminium' ? 'aluminium' : 'boisMdf');
      } else if (materialType === 'evier') {
        subcategory = 'evier';
        material = materialCatalog.getMaterial('cuisine', 'evier', 'inox');
      } else if (materialType === 'robinet') {
        subcategory = 'robinetCuisine';
        material = materialCatalog.getMaterial('cuisine', 'robinetCuisine', 'standard');
      } else if (materialType === 'hotte') {
        subcategory = 'hotte';
        material = materialCatalog.getMaterial('cuisine', 'hotte', 'electrique');
      }
    } 
    else if (category === 'sanitaire') {
      if (materialType === 'lavabo') {
        subcategory = 'lavabo';
        material = materialCatalog.getMaterial('sanitaire', 'lavabo', quality);
      } else if (materialType === 'wc') {
        subcategory = 'wc';
        material = materialCatalog.getMaterial('sanitaire', 'wc', quality);
      } else if (materialType === 'douche') {
        subcategory = 'douche';
        material = materialCatalog.getMaterial('sanitaire', 'douche', 'cabine');
      } else if (materialType === 'robinet') {
        subcategory = 'robinet';
        material = materialCatalog.getMaterial('sanitaire', 'robinet', 'mitigeur');
      }
    }
    else if (category === 'placards') {
      if (materialType === 'menuiserie') {
        subcategory = 'menuiserie';
        material = materialCatalog.getMaterial('placards', 'menuiserie', quality === 'aluminium' ? 'aluminium' : 'mdf');
      } else if (materialType === 'porte') {
        subcategory = 'portePlacard';
        material = materialCatalog.getMaterial('placards', 'portePlacard', quality);
      }
    }
    
    if (!material) {
      throw new Error(`Matériau non trouvé: ${category}/${materialType}/${quality}`);
    }
    
    // Calculer la surface
    const surface = materialCatalog.calculateSurface(dimensions, openings);
    
    // Calculer le prix
    let price;
    if (material.formula === 'unit' || material.formula === 'count') {
      price = materialCatalog.calculatePrice(surface, material, quantity);
    } else {
      price = materialCatalog.calculatePrice(surface, material, quantity);
    }
    
    // Calculer les accessoires pour la cuisine
    let accessories = null;
    let totalAmount = price.total;
    
    if (category === 'cuisine' && materialType === 'meuble') {
      accessories = await this.getCuisineAccessories(dimensions);
      totalAmount += accessories.totalCost;
    }
    
    if (category === 'cuisine' && materialType === 'planTravail') {
      accessories = await this.getPlanTravailAccessories(dimensions);
      totalAmount += accessories.totalCost;
    }
    
    if (category === 'sanitaire' && (materialType === 'wc' || materialType === 'lavabo')) {
      accessories = await this.getSanitaireAccessories(dimensions);
      totalAmount += accessories.totalCost;
    }
    
    return {
      estimationId: uuidv4(),
      date: new Date(),
      category: category,
      subcategory: subcategory,
      material: material.type,
      quality: quality,
      dimensions: dimensions,
      surface: surface,
      price: price,
      accessories: accessories,
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      currency: 'DZD'
    };
  }
  
  async getCuisineAccessories(dimensions) {
    const { length, quantity = 1 } = dimensions;
    const totalLength = length * quantity;
    
    const evier = materialCatalog.getMaterial('cuisine', 'evier', 'inox');
    const robinet = materialCatalog.getMaterial('cuisine', 'robinetCuisine', 'standard');
    const hotte = materialCatalog.getMaterial('cuisine', 'hotte', 'electrique');
    const rails = materialCatalog.getMaterial('cuisine', 'railsTiroir', 'coulissant');
    
    const evierCost = evier.basePrice * quantity;
    const robinetCost = robinet.basePrice * quantity;
    const hotteCost = hotte.basePrice * quantity;
    const railsCount = Math.ceil(totalLength * 2);
    const railsCost = railsCount * rails.basePrice;
    
    return {
      evier: { name: 'Évier', cost: evierCost, type: 'Inox' },
      robinet: { name: 'Robinet', cost: robinetCost, type: 'Standard' },
      hotte: { name: 'Hotte', cost: hotteCost, type: 'Électrique' },
      rails: { name: 'Rails tiroir', count: railsCount, cost: railsCost },
      totalCost: evierCost + robinetCost + hotteCost + railsCost
    };
  }
  
  async getPlanTravailAccessories(dimensions) {
    const { quantity = 1 } = dimensions;
    const evier = materialCatalog.getMaterial('cuisine', 'evier', 'inox');
    const robinet = materialCatalog.getMaterial('cuisine', 'robinetCuisine', 'standard');
    
    const evierCost = evier.basePrice * quantity;
    const robinetCost = robinet.basePrice * quantity;
    
    return {
      evier: { name: 'Évier', cost: evierCost },
      robinet: { name: 'Robinet', cost: robinetCost },
      totalCost: evierCost + robinetCost
    };
  }
  
  async getSanitaireAccessories(dimensions) {
    const { quantity = 1 } = dimensions;
    const tuyaux = materialCatalog.getMaterial('sanitaire', 'tuyaux', 'ppr');
    const silicone = materialCatalog.getMaterial('sanitaire', 'silicone', 'etancheite');
    
    const tuyauxLength = 3 * quantity;
    const tuyauxCost = tuyauxLength * tuyaux.basePrice;
    const siliconeQuantity = Math.ceil(quantity * 0.5);
    const siliconeCost = siliconeQuantity * silicone.basePrice;
    
    return {
      tuyaux: { name: 'Tuyaux PPR', length: tuyauxLength, cost: tuyauxCost },
      silicone: { name: 'Silicone', quantity: siliconeQuantity, cost: siliconeCost },
      totalCost: tuyauxCost + siliconeCost
    };
  }
  
  generateSummary(estimation) {
    return {
      success: true,
      data: {
        estimation_id: estimation.estimationId,
        date: estimation.date,
        category: estimation.category,
        material: estimation.material,
        quality: estimation.quality,
        dimensions: estimation.dimensions,
        surface_calculation: estimation.surface,
        cost_breakdown: estimation.price,
        accessories: estimation.accessories,
        total_amount: estimation.totalAmount,
        currency: estimation.currency
      }
    };
  }
}

module.exports = new CalculationService();