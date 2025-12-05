console.log(process.env.DATABASE_URL);

import dotenv from 'dotenv';
dotenv.config(); // carrega variáveis primeiro
import { Sequelize } from 'sequelize';


const database = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres'
});

export default database;
export { database };
