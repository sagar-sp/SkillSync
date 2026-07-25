import "dotenv/config";
export const config = {
    PORT: process.env.PORT || 3000,
    HOST: process.env.DB_HOST,
    DB_NAME: process.env.DB_NAME
}