import type {
  AuthStatus,
  UserJwtPayload,
} from "@app/types";
import type { Request } from "express";

export type AuthenticatedRequest<
  Params = any,
  ResBody = any,
  ReqBody = any,
  ReqQuery = any,
> = Request<Params, ResBody, ReqBody, ReqQuery> & {
  token?: string;
  currentUser?: UserJwtPayload;
  authStatus?: AuthStatus;
};
