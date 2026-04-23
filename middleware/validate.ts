import { Request, Response, NextFunction } from "express";
import { ObjectSchema } from "joi";
import { MiddlewareFunction } from "../src/api/v1/types/expressTypes";
import { HTTP_STATUS } from "../src/constants/httpConstants";

interface RequestSchemas {
    body?: ObjectSchema;
    params?: ObjectSchema;
    query?: ObjectSchema;
}

interface ValidationOptions {
    stripBody?: boolean;
    stripQuery?: boolean;
    stripParams?: boolean;
}

export const validateRequest = (
    schemas: RequestSchemas,
    options: ValidationOptions = {}
): MiddlewareFunction => {
    const defaultOptions = {
        stripBody: true,
        stripQuery: true,
        stripParams: true,
        ...options,
    };
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const errors: string[] = [];
            const validatePart = (
                schema: ObjectSchema,
                data: any,
                partName: string,
                shouldStrip: boolean
            ) => {
                const { error, value } = schema.validate(data, {
                    abortEarly: false,
                    stripUnknown: shouldStrip,
                });
                if (error) {
                    errors.push(
                        ...error.details.map(
                            (d) => `${partName}: ${d.message}`
                        )
                    );
                    return null;
                }
                return value;
            };
            if (schemas.body) {
                const validatedBody = validatePart(
                    schemas.body,
                    req.body,
                    "Body",
                    defaultOptions.stripBody
                );
                if (validatedBody) {
                    req.body = validatedBody;
                }
            }
            if (schemas.params) {
                const validatedParams = validatePart(
                    schemas.params,
                    req.params,
                    "Params",
                    defaultOptions.stripParams
                );
                if (validatedParams) {
                    req.params = validatedParams;
                }
            }
            if (schemas.query) {
                const validatedQuery = validatePart(
                    schemas.query,
                    req.query,
                    "Query",
                    defaultOptions.stripQuery
                );
                if (validatedQuery) {
                    req.query = validatedQuery;
                }
            }
            if (errors.length > 0) {
                return res.status(HTTP_STATUS.BAD_REQUEST).json({
                    status: "error",
                    error: `Validation error: ${errors.join(", ")}`,
                });
            }
            next();
        } catch (error: unknown) {
            return res.status(HTTP_STATUS.BAD_REQUEST).json({
                status: "error",
                error: (error as Error).message,
            });
        }
    };
};