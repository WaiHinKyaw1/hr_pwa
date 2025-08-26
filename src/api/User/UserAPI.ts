import { AppAPI } from "api";
import { CreateUserAPIRes, DeleteUserAPIRes, UpdateUserAPIRes, UserDetailAPIRes, UserListAPIRes } from "./UserAPIRes";
import { CreateUserAPIReq, UpdateUserAPIReq } from "./UserAPIReq";


const apiName = "/users";

export function getList(params?: any) {
  return AppAPI.get<UserListAPIRes[]>(apiName, {
    params: params,
  });
}

export function create(data: CreateUserAPIReq) {
  return AppAPI.post<CreateUserAPIRes>(apiName, data);
}

export function update(id: number, data: UpdateUserAPIReq) {
  return AppAPI.put<UpdateUserAPIRes>(`${apiName}/${id}`, data);
}

export function getById(id: number) {
  return AppAPI.get<UserDetailAPIRes>(`${apiName}/${id}`);
}

export function deleteById(id: number) {
  return AppAPI.delete<DeleteUserAPIRes>(`${apiName}/${id}`);
}
