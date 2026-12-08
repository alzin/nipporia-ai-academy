interface MigrationResult {
  content: any;
  warnings: string[];
  stats: {
    hotspotsMigrated: number;
    imagesConsolidated: boolean;
  };
}

export const migrateHotspotContent = (content: any): MigrationResult => {
  const result: MigrationResult = {
    content: { ...content },
    warnings: [],
    stats: {
      hotspotsMigrated: 0,
      imagesConsolidated: false
    }
  };

  if (!result.content.settings) {
    result.content.settings = {};
  }

  const imageUrls = new Set<string>();
  
  if (Array.isArray(result.content.items)) {
    result.content.items = result.content.items.map((item: any) => {
      if (item.imageUrl) {
        imageUrls.add(item.imageUrl);
        
        if (!result.content.settings.imageUrl) {
          result.content.settings.imageUrl = item.imageUrl;
          result.stats.imagesConsolidated = true;
        }
        
        const { imageUrl, ...rest } = item;
        result.stats.hotspotsMigrated++;
        return rest;
      }
      return item;
    });
  }

  if (imageUrls.size > 1) {
    result.warnings.push(`Found ${imageUrls.size} different images across hotspots. Using first one as the slide image.`);
  }

  return result;
};

export const validateHotspotContent = (content: any) => {
  const warnings: string[] = [];
  const errors: string[] = [];
  
  if (!content) {
    errors.push('Content is undefined or null');
    return { isValid: false, errors, warnings };
  }

  if (Array.isArray(content.items)) {
    content.items.forEach((item: any, index: number) => {
      if (!item.id) {
        warnings.push(`Hotspot #${index + 1}: Missing ID, will be generated`);
      }
      if (item.imageUrl && !content.settings?.imageUrl) {
        warnings.push(`Hotspot #${index + 1}: Has individual image that will be moved to slide settings`);
      }
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

export const batchMigrateHotspots = (slides: any[]) => {
  return slides.map(slide => {
    if (slide.content?.type === 'hotspot') {
      return migrateHotspotContent(slide.content);
    }
    return {
      content: slide.content,
      warnings: ['Not a hotspot slide, skipping migration'],
      stats: { hotspotsMigrated: 0, imagesConsolidated: false }
    };
  });
};
