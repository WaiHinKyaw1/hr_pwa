import { AppAPI } from "api";
import { LoginAPIReq } from "./AuthAPIReq";
import { LoginAPIRes } from "./AuthAPIRes";

export function login(data: LoginAPIReq) {
  return AppAPI.post<LoginAPIRes>("/login", data);
}
