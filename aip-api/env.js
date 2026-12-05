import * as dotenv from 'dotenv';
import { cleanEnv, port, str } from 'envalid';

dotenv.config();

// All secrets come from .env (see .gitignore); none are built in.
const env = cleanEnv(process.env, {
	ENV: str({ choices: ['local', 'production'], default: 'local' }),
	PORT: port({ default: 4500 }),
	ADMIN_EMAIL: str(),
	ADMIN_PASSWORD: str(),
	JWT_SECRET_KEY: str(),
	JWT_EXPIRES: str({ default: '7 days' }),
	MANATAL_API_KEY: str(),
	MANATAL_ORGANIZATION: str(),
	SEND_IN_BLUE_HOST: str(),
	SEND_IN_BLUE_PORT: str({ default: 587 }),
	SEND_IN_BLUE_USER: str(),
	SEND_IN_BLUE_PASSWORD: str(),
	SEND_IN_BLUE_API_KEY: str(),
	USER_MAIL: str(),
	CLOUDFLARE_SECRET_KEY: str(),
});

export default env;
