import { Request, Response, NextFunction } from 'express';

interface ValidationRule {
    field: string;
    type: 'string' | 'email' | 'number' | 'array' | 'object';
    required?: boolean;
    min?: number;
    max?: number;
}

export const validate = (rules: ValidationRule[]) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        const errors: string[] = [];

        for (const rule of rules) {
            const value = req.body[rule.field];

            // Required check
            if (rule.required && (value === undefined || value === null || value === '')) {
                errors.push(`${rule.field} is required`);
                continue;
            }

            if (value === undefined || value === null) continue;

            // Type checks
            switch (rule.type) {
                case 'email': {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        errors.push(`${rule.field} must be a valid email`);
                    }
                    break;
                }
                case 'string':
                    if (typeof value !== 'string') {
                        errors.push(`${rule.field} must be a string`);
                    } else {
                        if (rule.min && value.length < rule.min) {
                            errors.push(`${rule.field} must be at least ${rule.min} characters`);
                        }
                        if (rule.max && value.length > rule.max) {
                            errors.push(`${rule.field} must be at most ${rule.max} characters`);
                        }
                    }
                    break;
                case 'number':
                    if (typeof value !== 'number' && isNaN(Number(value))) {
                        errors.push(`${rule.field} must be a number`);
                    }
                    break;
                case 'array':
                    if (!Array.isArray(value)) {
                        errors.push(`${rule.field} must be an array`);
                    } else if (rule.min && value.length < rule.min) {
                        errors.push(`${rule.field} must have at least ${rule.min} items`);
                    }
                    break;
                case 'object':
                    if (typeof value !== 'object' || Array.isArray(value)) {
                        errors.push(`${rule.field} must be an object`);
                    }
                    break;
            }
        }

        if (errors.length > 0) {
            res.status(400).json({ error: 'Validation failed', details: errors });
            return;
        }

        next();
    };
};

// Predefined validation rules
export const registerValidation = validate([
    { field: 'email', type: 'email', required: true },
    { field: 'password', type: 'string', required: true, min: 6 },
    { field: 'full_name', type: 'string', required: true, min: 2 },
    { field: 'phone', type: 'string' }
]);

export const loginValidation = validate([
    { field: 'email', type: 'email', required: true },
    { field: 'password', type: 'string', required: true }
]);

export const orderValidation = validate([
    { field: 'items', type: 'array', required: true, min: 1 },
    { field: 'shipping_address', type: 'object', required: true },
    { field: 'payment_method', type: 'string', required: true }
]);

export const productValidation = validate([
    { field: 'name', type: 'string', required: true, min: 2 },
    { field: 'price', type: 'number', required: true }
]);

export const categoryValidation = validate([
    { field: 'name', type: 'string', required: true, min: 2 }
]);
