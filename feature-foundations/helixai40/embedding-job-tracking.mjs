/**
 * Add embedding generation job tracking
 *
 * Standalone HelixAI feature foundation.
 * This module is not automatically connected to the application UI,
 * API, model runtime, or database.
 */

export const featureDefinition = Object.freeze({
  name: "embedding-job-tracking",
  title: "Add embedding generation job tracking"
});

export const requiredFields = Object.freeze([
  'documentId', 'embeddingModel', 'jobStatus', 'createdAt'
]);

export function validateFeatureRecord(value) {
  const errors = [];

  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return {
      valid: false,
      errors: ["A feature record object is required."]
    };
  }

  for (const field of requiredFields) {
    const fieldValue = value[field];

    if (
      typeof fieldValue !== "string" ||
      fieldValue.trim().length === 0
    ) {
      errors.push(field + " is required and must be a non-empty string.");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
