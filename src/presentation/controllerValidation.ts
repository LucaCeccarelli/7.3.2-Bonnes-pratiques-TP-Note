import { Request } from "express";
import { isValidUuid } from "../application/validation";
import { BadRequestError } from "../domain/errors/BadRequestError";

export function ensureValidUuid(uuid: string): void {
  if (!isValidUuid(uuid)) {
    throw new BadRequestError('Invalid uuid format');
  }
}

export function ensureBody(req: Request): void {
  if (!req.body || Object.keys(req.body).length === 0) {
    throw new BadRequestError('Request body is required');
  }
}
