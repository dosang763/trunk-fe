import { refreshTokenStorage } from "@/stores/storageManager";
import { AuthService } from "../stores/auth/AuthService";

const refreshToken = async () => {
  const reToken = refreshTokenStorage.get();
  if (!reToken) throw new Error("refresh token does not exist");
  const response = await AuthService.refreshToken(reToken);

  const token = response.data.data.access_token;
  const newRefreshToken = response.data.data.refresh_token;
  return [token, newRefreshToken];
};

export default refreshToken;
