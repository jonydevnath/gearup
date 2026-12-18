import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";
import { providersService } from "./providers.service";
import { Role } from "../../../generated/prisma/enums";

const addGear = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const providerId = req.user?.id;
    const payload = req.body;

    const result = await providersService.addGearInDB(
      payload,
      providerId as string,
    );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Add gear to inventory successfully",
      data: {
        result,
      },
    });
  },
);

const updateGear = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    const gearId = req.params.gearId;

    if (!gearId) {
      throw new Error("Gear Id Required In Params");
    }

    const payload = req.body;

    const result = await providersService.updateGearInDB(
      gearId as string,
      payload,
      user as { id: string; role: Role },
    );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Gear updated successfully",
      data: {
        result,
      },
    });
  },
);

const updateGearAvailability = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    const gearId = req.params.gearId;
    const { isAvailable } = req.body;

    if (!gearId) {
      throw new Error("Gear Id Required In Params");
    }

    if (typeof isAvailable !== "boolean") {
      throw new Error("A valid gear availability status is required.");
    }

    const result = await providersService.updateGearInDB(
      gearId as string,
      { isAvailable },
      user as { id: string; role: Role },
    );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: `Gear ${isAvailable ? "enabled" : "disabled"} successfully`,
      data: { result },
    });
  },
);

const getProviderOrders = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const result = await providersService.getProviderOrdersFromDB(
      req.user!.id,
    );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Provider rental orders retrieved successfully",
      data: result,
    });
  },
);

const getProviderGears = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);
    const result = await providersService.getProviderGearsFromDB(
      req.user!.id,
      page,
      limit,
    );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Provider gear inventory retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  },
);

const getAllGearsFilter = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const query = req.query;

    const result = await providersService.getAllGearsFilterInDB(query);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Gear items retrieved successfully",
      meta: result.meta,
      data: result.data,
    });
  },
);

const getGearById = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    const result = await providersService.getGearByIdFromDB(id as string);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Gear item retrieved successfully",
      data: result,
    });
  },
);

export const providersController = {
  addGear,
  updateGear,
  updateGearAvailability,
  getProviderOrders,
  getProviderGears,
  getAllGearsFilter,
  getGearById,
};
