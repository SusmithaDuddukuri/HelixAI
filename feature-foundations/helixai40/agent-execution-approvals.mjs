/**
 * Add agent execution approval records
 *
 * Standalone HelixAI feature foundation.
 * This module is not automatically connected to the application UI,
 * API, model runtime, or database.
 */

export const featureDefinition = Object.freeze({
  name: "agent-execution-approvals",
  title: "Add agent execution approval records"
});

export const requiredFields = Object.freeze([
  'executionId', 'requestedBy', 'approvalStatus', 'reviewedAt'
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
