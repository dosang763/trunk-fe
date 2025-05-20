export const cryptoPublicKey = process.env.NEXT_PUBLIC_CRYPTO_PUBLIC_KEY;
export const cryptoSecretKey = process.env.NEXT_PUBLIC_CRYPTO_SECRET_KEY?.replace(/\\n/g, "\n");
export const passwordForEncrypt = process.env.NEXT_PUBLIC_PASSWORD;
export const accessLogin = process.env.NEXT_PUBLIC_ACCESS_LOGIN_KEY;

export const linkConnectToToomics = process.env.NEXT_PUBLIC_CONNECT_TO_TOOMICS;
