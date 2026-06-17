import { AppError } from "../utils/AppError.js";

export function errorHandler(error, request, response, next) {
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      error: {
        message: error.message
      }
    });
  }

  console.error(error);

  return response.status(500).json({
    error: {
      message: "Erro interno do servidor"
    }
  });
}
