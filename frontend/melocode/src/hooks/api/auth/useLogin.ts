import type {
  LoginRequestBody,
  LoginResponseBody,
} from "@app/types";
import { useAuth } from "../../../contexts/AuthContext";
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { apiClient } from "../../../api/api";
import type { AppError } from "../../../shared/errors/AppError";

export const login = async ({
  username,
  password,
}: LoginRequestBody): Promise<LoginResponseBody> => {
  const response = await apiClient.post("/auth/login", {
    username,
    password,
  });
  return response.data;
};

export function useLogin() {
  const { login: loginInStorage } = useAuth();
  const navigate = useNavigate();

  return useMutation<
    LoginResponseBody,
    AppError,
    LoginRequestBody
  >({
    mutationFn: login,
    mutationKey: ["login"],
    onSuccess: (data) => {
      loginInStorage(data);
      navigate("/app");
    },
  });
}
