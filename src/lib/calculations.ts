/**
 * Calculate alkalinity from titration data
 * Formula: Alkalinity (mg/L as CaCO3) = (V_titrant × N_titrant × 50000) / V_sample
 *
 * @param sampleVolume - Volume of water sample in mL
 * @param titrantVolume - Volume of titrant (acid) used in mL
 * @param titrantNormality - Normality of the titrant (N)
 * @returns Alkalinity in mg/L as CaCO3
 */
export function calculateAlkalinity(
  sampleVolume: number,
  titrantVolume: number,
  titrantNormality: number
): number {
  if (sampleVolume <= 0) throw new Error('Sample volume must be positive');
  return (titrantVolume * titrantNormality * 50000) / sampleVolume;
}

/**
 * Calculate salinity using the salt mass/volume method
 * Practical for lab prep or aquaculture
 *
 * @param saltMass - Mass of salt in grams
 * @param waterVolume - Volume of water in liters
 * @returns Salinity in ppt (parts per thousand)
 */
export function calculateSalinity(
  saltMass: number,
  waterVolume: number
): number {
  if (saltMass < 0) throw new Error('Salt mass must be non-negative');
  if (waterVolume <= 0) throw new Error('Water volume must be strictly positive');

  return saltMass / waterVolume;
}

/**
 * Get quality level based on alkalinity value
 */
export function getAlkalinityQuality(value: number): {
  level: string;
  color: string;
  description: string;
} {
  if (value < 20) {
    return {
      level: 'Very Low',
      color: '#ef4444',
      description: 'Water has very low buffering capacity. May cause pH swings.',
    };
  } else if (value < 75) {
    return {
      level: 'Low',
      color: '#f97316',
      description: 'Below recommended range. Consider adding buffering agents.',
    };
  } else if (value <= 200) {
    return {
      level: 'Optimal',
      color: '#22c55e',
      description: 'Excellent buffering capacity. Ideal for most aquatic life.',
    };
  } else if (value <= 300) {
    return {
      level: 'High',
      color: '#f97316',
      description: 'Above typical range. Monitor pH stability.',
    };
  } else {
    return {
      level: 'Very High',
      color: '#ef4444',
      description: 'Very high alkalinity. May indicate mineral-rich water source.',
    };
  }
}

/**
 * Get quality level based on salinity value (PSU)
 */
export function getSalinityQuality(value: number): {
  level: string;
  color: string;
  description: string;
} {
  if (value < 0.5) {
    return {
      level: 'Fresh Water',
      color: '#3b82f6',
      description: 'Fresh water. Suitable for freshwater aquatic species.',
    };
  } else if (value < 5) {
    return {
      level: 'Brackish (Low)',
      color: '#22c55e',
      description: 'Low brackish water. Transitional zone species thrive here.',
    };
  } else if (value < 18) {
    return {
      level: 'Brackish',
      color: '#f97316',
      description: 'Brackish water. Suitable for euryhaline species.',
    };
  } else if (value <= 36) {
    return {
      level: 'Seawater',
      color: '#06b6d4',
      description: 'Normal seawater range. Ideal for marine species.',
    };
  } else {
    return {
      level: 'Hypersaline',
      color: '#ef4444',
      description: 'Hypersaline conditions. Only specialized organisms survive.',
    };
  }
}
