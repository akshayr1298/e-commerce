import * as dotenv from "dotenv";

dotenv.config();

interface IConfig {
  port: number;
  origin: string;
  jwtSecret: string;
  accessTokenExpireTime: string;
  refreshTokenExpireTime: string;
  NODE_ENV: string;
}
//* env config for dev
const port: number = Number(process.env.PORT) ?? 4000;
const development: IConfig = {
  port: port,
  origin: process.env.ORIGIN ?? "*",
  jwtSecret: process.env.SECRET ?? "e8e026ea45db7149c886d0a0af75533b",
  accessTokenExpireTime: process.env.ACCESS_TOKEN_EXPIRE_TIME_MSEC ?? "15m",
  refreshTokenExpireTime: process.env.REFRESH_TOKEN_EXPIRE_TIME_MSEC ?? "5d",
  NODE_ENV: process.env.NODE_ENV ?? "development",
};

export default development;
