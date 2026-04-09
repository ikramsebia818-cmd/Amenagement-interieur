// Catalogue complet des matériaux
class MaterialCatalogService {
  constructor() {
    this.materials = {
      // ========== PLACARDS ==========
      placards: {
        menuiserie: {
          mdf: {
            category: 'Menuiserie',
            type: 'MDF',
            unit: 'm²',
            minPrice: 4000,
            maxPrice: 6000,
            basePrice: 5000,
            wasteFactor: 0.10,
            formula: 'surface'
          },
          aluminium: {
            category: 'Menuiserie',
            type: 'Aluminium',
            unit: 'm²',
            minPrice: 8000,
            maxPrice: 12000,
            basePrice: 10000,
            wasteFactor: 0.12,
            formula: 'surface'
          }
        },
        portePlacard: {
          coulissante: {
            category: 'Porte placard',
            type: 'Coulissante',
            unit: 'unité',
            minPrice: 12000,
            maxPrice: 20000,
            basePrice: 16000,
            wasteFactor: 0.05,
            formula: 'unit'
          },
          battante: {
            category: 'Porte placard',
            type: 'Battante',
            unit: 'unité',
            minPrice: 8000,
            maxPrice: 15000,
            basePrice: 11500,
            wasteFactor: 0.05,
            formula: 'unit'
          }
        },
        accessoires: {
          charnieres: {
            category: 'Accessoire',
            type: 'Standard',
            unit: 'pièce',
            minPrice: 400,
            maxPrice: 800,
            basePrice: 600,
            wasteFactor: 0.02,
            formula: 'count'
          },
          rails: {
            category: 'Accessoire',
            type: 'Coulissant',
            unit: 'set',
            minPrice: 2500,
            maxPrice: 5000,
            basePrice: 3750,
            wasteFactor: 0.02,
            formula: 'linear'
          },
          poignees: {
            category: 'Accessoire',
            type: 'Design',
            unit: 'pièce',
            minPrice: 200,
            maxPrice: 600,
            basePrice: 400,
            wasteFactor: 0.02,
            formula: 'count'
          }
        },
        finition: {
          vernis: {
            category: 'Finition',
            type: 'Brillant',
            unit: 'litre',
            minPrice: 2000,
            maxPrice: 3000,
            basePrice: 2500,
            wasteFactor: 0.15,
            formula: 'surface',
            coverage: 8
          }
        }
      },
      
      // ========== SANITAIRE ==========
      sanitaire: {
        lavabo: {
          standard: {
            category: 'Lavabo',
            type: 'Standard',
            unit: 'unité',
            minPrice: 20000,
            maxPrice: 30000,
            basePrice: 25000,
            wasteFactor: 0.05,
            formula: 'unit'
          },
          luxe: {
            category: 'Lavabo',
            type: 'Luxe',
            unit: 'unité',
            minPrice: 40000,
            maxPrice: 70000,
            basePrice: 55000,
            wasteFactor: 0.05,
            formula: 'unit'
          }
        },
        wc: {
          classique: {
            category: 'WC',
            type: 'Classique',
            unit: 'unité',
            minPrice: 25000,
            maxPrice: 40000,
            basePrice: 32500,
            wasteFactor: 0.05,
            formula: 'unit'
          },
          suspendu: {
            category: 'WC',
            type: 'Suspendu',
            unit: 'unité',
            minPrice: 40000,
            maxPrice: 80000,
            basePrice: 60000,
            wasteFactor: 0.05,
            formula: 'unit'
          }
        },
        douche: {
          cabine: {
            category: 'Douche',
            type: 'Cabine',
            unit: 'unité',
            minPrice: 30000,
            maxPrice: 70000,
            basePrice: 50000,
            wasteFactor: 0.08,
            formula: 'unit'
          }
        },
        robinet: {
          mitigeur: {
            category: 'Robinet',
            type: 'Mitigeur',
            unit: 'unité',
            minPrice: 5000,
            maxPrice: 12000,
            basePrice: 8500,
            wasteFactor: 0.03,
            formula: 'unit'
          }
        },
        tuyaux: {
          pvc: {
            category: 'Tuyaux',
            type: 'PVC',
            unit: 'mètre',
            minPrice: 300,
            maxPrice: 800,
            basePrice: 550,
            wasteFactor: 0.10,
            formula: 'linear'
          },
          ppr: {
            category: 'Tuyaux',
            type: 'PPR',
            unit: 'mètre',
            minPrice: 400,
            maxPrice: 1000,
            basePrice: 700,
            wasteFactor: 0.10,
            formula: 'linear'
          }
        },
        silicone: {
          etancheite: {
            category: 'Silicone',
            type: 'Étanchéité',
            unit: 'cartouche',
            minPrice: 800,
            maxPrice: 1500,
            basePrice: 1150,
            wasteFactor: 0.15,
            formula: 'linear',
            coverage: 10
          }
        }
      },
      
      // ========== CUISINE ==========
      cuisine: {
        meuble: {
          boisMdf: {
            category: 'Meuble cuisine',
            type: 'Bois MDF',
            unit: 'mètre',
            minPrice: 15000,
            maxPrice: 30000,
            basePrice: 22500,
            wasteFactor: 0.10,
            formula: 'linear'
          },
          aluminium: {
            category: 'Meuble cuisine',
            type: 'Aluminium',
            unit: 'mètre',
            minPrice: 25000,
            maxPrice: 40000,
            basePrice: 32500,
            wasteFactor: 0.10,
            formula: 'linear'
          }
        },
        planTravail: {
          bois: {
            category: 'Plan travail',
            type: 'Bois',
            unit: 'm²',
            minPrice: 6000,
            maxPrice: 10000,
            basePrice: 8000,
            wasteFactor: 0.08,
            formula: 'surface'
          },
          marbre: {
            category: 'Plan travail',
            type: 'Marbre',
            unit: 'm²',
            minPrice: 12000,
            maxPrice: 25000,
            basePrice: 18500,
            wasteFactor: 0.12,
            formula: 'surface'
          }
        },
        evier: {
          inox: {
            category: 'Évier',
            type: 'Inox',
            unit: 'unité',
            minPrice: 8000,
            maxPrice: 20000,
            basePrice: 14000,
            wasteFactor: 0.05,
            formula: 'unit'
          }
        },
        robinetCuisine: {
          standard: {
            category: 'Robinet',
            type: 'Standard',
            unit: 'unité',
            minPrice: 5000,
            maxPrice: 10000,
            basePrice: 7500,
            wasteFactor: 0.03,
            formula: 'unit'
          }
        },
        hotte: {
          electrique: {
            category: 'Hotte',
            type: 'Électrique',
            unit: 'unité',
            minPrice: 20000,
            maxPrice: 50000,
            basePrice: 35000,
            wasteFactor: 0.05,
            formula: 'unit'
          }
        },
        railsTiroir: {
          coulissant: {
            category: 'Accessoire',
            type: 'Coulissant',
            unit: 'set',
            minPrice: 2000,
            maxPrice: 4000,
            basePrice: 3000,
            wasteFactor: 0.02,
            formula: 'count'
          }
        }
      }
    };
  }

  getMaterial(category, subcategory, type) {
    try {
      return this.materials[category][subcategory][type];
    } catch (error) {
      return null;
    }
  }

  getAllMaterialsByCategory(category) {
    return this.materials[category] || {};
  }

  getPriceRange(category, subcategory, type) {
    const material = this.getMaterial(category, subcategory, type);
    if (material) {
      return {
        min: material.minPrice,
        max: material.maxPrice,
        base: material.basePrice,
        unit: material.unit
      };
    }
    return null;
  }

  calculateSurface(dimensions, openings = []) {
    const { length, width, height, quantity = 1 } = dimensions;
    
    let grossSurface = 0;
    if (width && height) {
      grossSurface = length * height * quantity;
    } else if (length && width) {
      grossSurface = length * width * quantity;
    } else if (length && height) {
      grossSurface = length * height * quantity;
    } else {
      grossSurface = length * quantity;
    }
    
    let openingsSurface = 0;
    if (openings && openings.length > 0) {
      openingsSurface = openings.reduce((sum, opening) => {
        const area = opening.length * (opening.width || opening.height || 1);
        return sum + (area * (opening.count || 1));
      }, 0);
    }
    
    const netSurface = Math.max(0, grossSurface - openingsSurface);
    
    return {
      brute: parseFloat(grossSurface.toFixed(2)),
      ouvertures: parseFloat(openingsSurface.toFixed(2)),
      nette: parseFloat(netSurface.toFixed(2)),
      unite: 'm²'
    };
  }

  calculatePrice(surface, material, quantity = 1) {
    const unitPrice = material.basePrice;
    let subTotal = 0;
    
    switch(material.formula) {
      case 'surface':
        subTotal = surface.nette * unitPrice * quantity;
        break;
      case 'linear':
        subTotal = surface.nette * unitPrice * quantity;
        break;
      case 'unit':
      case 'count':
        subTotal = unitPrice * quantity;
        break;
      default:
        subTotal = unitPrice * quantity;
    }
    
    const finalTotal = subTotal * (1 + material.wasteFactor);
    
    return {
      prix_unitaire: unitPrice,
      sous_total: parseFloat(subTotal.toFixed(2)),
      facteur_perte: material.wasteFactor,
      total: parseFloat(finalTotal.toFixed(2)),
      devise: 'DZD'
    };
  }
}

module.exports = new MaterialCatalogService();