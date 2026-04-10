import { Request, Response, NextFunction } from "express";
import { auth } from "../../../../config/firebaseConfig";
import { successResponse } from "../../../../models/responseModel";
import { HTTP_STATUS } from "../../../../constants/httpConstants";

const VALID_ROLES = ["admin", "leader", "member"];

export const setCustomClaims = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { uid, role } = req.body;

  try {
    // Basic validation
    if (!uid || !role) {
      res.status(HTTP_STATUS.BAD_REQUEST).json(
        successResponse({}, "uid and role are required")
      );
      return;
    }

    // Validate role
    if (!VALID_ROLES.includes(role)) {
      res.status(HTTP_STATUS.BAD_REQUEST).json(
        successResponse({}, "Invalid role. Must be admin, leader, or member")
      );
      return;
    }

    // Set Firebase custom claims
    await auth.setCustomUserClaims(uid, { role });

    res.status(HTTP_STATUS.OK).json(
      successResponse(
        {},
        `Custom claims set for user: ${uid}. User must re-login to refresh token.`
      )
    );
  } catch (error) {
    console.error("setCustomClaims error:", error);
    next(error);
  }
};