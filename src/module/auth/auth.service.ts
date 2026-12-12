import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../../config";
import { pool } from "../../db";
import type { IUser } from "./auth.interface";

const signUpIntoDB = async (payload: IUser) => {
  const { name, email, password, role } = payload;
  const hashPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
    INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,COALESCE($4,'attendee')) RETURNING *
    `,
    [name, email, hashPassword, role],
  );
  delete result.rows[0].password;
  return result;
};

const loginIntoDB = async (payload: { email: string; password: string }) => {
  const { email, password } = payload;
  //* check user exists??
  const userResponse = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [email],
  );
  const user = userResponse.rows[0];
  if (!user) {
    throw new Error("User not found!");
  }

  //* check password matched??
  const matchPassword = await bcrypt.compare(password, user.password);
  if (!matchPassword) {
    throw new Error("Invalid credential!");
  }

  //* generate token and payload??
  const jwtPayload = { id: user.id, role: user.role };
  const access_token = jwt.sign(jwtPayload, config.access_secrete, {
    expiresIn: "7d",
  });

  const { id, name, role } = user;
  return { token: access_token, user: { id, name, email, role } };
};

export const authService = {
  signUpIntoDB,
  loginIntoDB,
};
