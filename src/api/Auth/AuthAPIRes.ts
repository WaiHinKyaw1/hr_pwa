
export interface LoginAPIRes {
  user: {
    username: string;
    password: string;
  }
  token: string;
}

export interface changePasswordAPIRes{
    old_password : string,
    new_password : string,
    confirmed_password : string,
    message: string
}
