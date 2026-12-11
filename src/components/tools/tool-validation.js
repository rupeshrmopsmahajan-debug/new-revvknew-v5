import { compileFormula } from './formula';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const IDENTIFIER = /^[A-Za-z_]\w*$/;
const RESERVED = ['Math', '__proto__', 'constructor', 'prototype'];

const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isList = (v) => Array.isArray(v) && v.length > 0;

export const isSlug = (v) => typeof v === 'string' && SLUG.test(v);

/** Returns a list of error messages. An empty list means the tool is valid. */
export function validateTool(tool) {
  const errors = [];

  if (!isSlug(tool.slug)) errors.push('slug must look like "emi-calculator"');
  if (!isSlug(tool.category)) errors.push('category must be a category slug');
  for (const key of ['name', 'info']) {
    if (!isText(tool[key])) errors.push(`${key} is required`);
  }
  for (const key of ['imageAlt', 'note', 'example']) {
    if (tool[key] != null && typeof tool[key] !== 'string') errors.push(`${key} must be text`);
  }
  if (tool.image && !/^\/(?!\/)/.test(tool.image)) {
    errors.push('image must be a path inside /public, for example /home/photo.webp');
  }
  if (tool.isActive !== undefined && typeof tool.isActive !== 'boolean') {
    errors.push('isActive must be true or false');
  }
  if (tool.sortOrder !== undefined && !Number.isInteger(tool.sortOrder)) {
    errors.push('sortOrder must be a whole number');
  }
  if (!isText(tool.result?.title)) errors.push('result.title is required');

  const { fields, logic } = tool;
  const items = tool.result?.items;
  if (!isList(fields)) errors.push('fields must be a non-empty array');
  if (!isList(logic)) errors.push('logic must be a non-empty array');
  if (!isList(items)) errors.push('result.items must be a non-empty array');
  if (!isList(fields) || !isList(logic) || !isList(items)) return errors;

  const known = new Set();
  const fieldIds = new Set();
  const addId = (id, where) => {
    if (typeof id !== 'string' || !IDENTIFIER.test(id) || RESERVED.includes(id)) {
      errors.push(`${where}: "${id}" is not a valid id`);
    } else if (known.has(id)) {
      errors.push(`${where}: id "${id}" is used twice`);
    } else {
      known.add(id);
    }
  };

  fields.forEach((field, i) => {
    const where = `fields[${i}]`;
    if (!isObject(field)) return errors.push(`${where} must be an object`);
    addId(field.id, where);
    fieldIds.add(field.id);
    if (!isText(field.label)) errors.push(`${where}: label is required`);
    if (!['input', 'select'].includes(field.type)) {
      errors.push(`${where}: type must be "input" or "select"`);
    }
    if (field.type === 'select' && !(isList(field.values) && field.values.every(isText))) {
      errors.push(`${where}: a select needs a values array of text`);
    }
  });

  // Rules run in order, so each one may only use fields and earlier rules.
  logic.forEach((rule, i) => {
    const where = `logic[${i}]`;
    if (!isObject(rule)) return errors.push(`${where} must be an object`);

    if (rule.formula !== undefined) {
      try {
        const unknown = compileFormula(rule.formula).variables.filter((v) => !known.has(v));
        if (unknown.length) errors.push(`${where}: unknown variable(s) ${unknown.join(', ')}`);
      } catch (error) {
        errors.push(`${where}: ${error.message}`);
      }
    } else if (rule.type === 'lookup') {
      if (!fieldIds.has(rule.field)) errors.push(`${where}: field "${rule.field}" does not exist`);
      if (!isObject(rule.values) || !Object.values(rule.values).every(Number.isFinite)) {
        errors.push(`${where}: values must map each option to a number`);
      }
    } else if (rule.type === 'tier') {
      if (!known.has(rule.compare)) errors.push(`${where}: compare "${rule.compare}" is unknown`);
      const ok =
        isList(rule.ranges) &&
        rule.ranges.every((r) => isObject(r) && Number.isFinite(r.max) && isText(r.label));
      if (!ok) errors.push(`${where}: ranges must be [{ max: number, label: text }]`);
    } else {
      errors.push(`${where}: needs a formula, or type "lookup" or "tier"`);
    }
    addId(rule.id, where);
  });

  items.forEach((item, i) => {
    if (!isText(item?.label)) errors.push(`result.items[${i}]: label is required`);
    if (!known.has(item?.value)) {
      errors.push(`result.items[${i}]: "${item?.value}" does not match any field or rule id`);
    }
  });

  return errors;
}
