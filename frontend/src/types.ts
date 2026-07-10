export class ApiError extends Error {
  data: any;
  status: number;
  errors?: Record<string, string[]>;

  constructor(message: string, data?: any, status?: number) {
    super(message);
    this.name = "ApiError";
    this.data = data;
    this.status = status || 500;
    this.errors = data?.errors;
  }
}

export type TUser = {
  id: number;
  email: string;
  username: String;
  locale: string;
  invitation_token?: string;
} & TCrudDate;

export type TCrudDate = {
  created_at: string;
  updated_at: string;
};
