import type { Request, Response, NextFunction } from "express";
import SecurityService from "../services/security.service";
import { AppError } from "../errors/error";
import UserService from "../services/user.service";
const securityService = new SecurityService();
const INVALID_TOKEN_MESSAGE = "token não encontrado ou inválido";
const TOKEN_EXPIRED_MESSAGE = "token expirado";
const TOKEN_INVALID_MESSAGE = "token inválido";

export default class AuthMiddleware {
	static async authenticate(
		req: Request,
		res: Response,
		next: NextFunction,
	): Promise<void> {
		const authHeader = req.headers.authorization;

		if (!authHeader?.startsWith("Bearer ")) {
			AppError.unauthorized(
				"user",
				"authenticate",
				INVALID_TOKEN_MESSAGE,
			);
		}

		const token = authHeader.substring(7);

		try {
			const verifiedPayload = securityService.verifyToken(token);

			if (
				typeof verifiedPayload === "string" ||
				typeof verifiedPayload !== "object"
			) {
				AppError.unauthorized(
					"user",
					"authenticate",
					INVALID_TOKEN_MESSAGE,
				);
			}

			if (
				typeof verifiedPayload.id !== "string" ||
				typeof verifiedPayload.username !== "string" ||
				typeof verifiedPayload.email !== "string"
			) {
				AppError.unauthorized(
					"user",
					"authenticate",
					"token não encontrado ou inválido",
				);
			}

			req.user = await UserService.findById(verifiedPayload.id);
			next();
		} catch (error) {
			const jwtError = error as { name?: string } | null;

			if (jwtError?.name === "TokenExpiredError") {
				AppError.unauthorized(
					"user",
					"authenticate",
					TOKEN_EXPIRED_MESSAGE,
				);
			}

			if (
				jwtError?.name === "JsonWebTokenError" ||
				jwtError?.name === "NotBeforeError"
			) {
				AppError.unauthorized(
					"user",
					"authenticate",
					TOKEN_INVALID_MESSAGE,
				);
			}

			next(error);
		}
	}
}
