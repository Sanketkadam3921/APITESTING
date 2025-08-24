import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken"
import pool from "../../config/db.js";
import { AuthQueries } from "./auth.queries.js";

export const AuthService = {
    register: async (name, email, password) => {
        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(AuthQueries.createUser, [
            name,
            email,
            hashedPassword,
        ]);

        return result.rows[0];
    },

    login: async (email, password) => {
        const result = await pool.query(AuthQueries.findUserByEmail, [email]);
        const user = result.rows[0];

        if (!user) throw new Error("User not found");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new Error("Invalid credentials");

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return { token, user: { id: user.id, name: user.name, email: user.email } };
    },

    getProfile: async (id) => {
        const result = await pool.query(AuthQueries.findUserById, [id]);
        return result.rows[0];
    },
};
