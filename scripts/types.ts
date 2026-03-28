// types.ts
export enum AuthenticationMethod {
  UsernamePassword,
  Google,
  Facebook,
}

export interface User {
  id: string;
  email: string;
  username: string;
  authenticationMethods: AuthenticationMethod[];
}

export interface Token {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
}

export interface RequestAuth {
  username: string;
  password: string;
  authenticationMethod: AuthenticationMethod;
}

export interface RequestGoogleAuth {
  code: string;
  redirect_uri: string;
}

export interface RequestFacebookAuth {
  code: string;
  redirect_uri: string;
}

export interface ResponseAuth {
  user: User;
  token: Token;
}