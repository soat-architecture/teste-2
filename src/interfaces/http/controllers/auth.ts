import { Request, Response } from "express";
import { knex } from "../../database/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;

export async function login(req: Request, res: Response) {
    const { document, password } = req.body;

    let user = await knex("users").where({ document }).first();

    if (!user) {
        return res.status(401).json({error: "Usuário ou senha inválidos"});
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        return res.status(401).json({ error: "Usuário ou senha inválidos" });
    }

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "1h" });

    return res.json({ token });
}
