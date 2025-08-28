import type {Request, Response} from 'express'
import { knex } from '../interfaces/database/db'

export async function checkSystemHealth(req: Request, res: Response) {
    try {
        const dbStatus = await knex.raw('SELECT 1');

        if (!dbStatus) {
            return res.status(503).json({ status: "error", db: "unavailable" });
        }

        return res.status(200).json({
            status: "ok",
            db: "available",
            uptime: process.uptime(),
            timestamp: new Date(),
        });
    } catch (err) {
        return res.status(500).json({ status: "error", message: "Internal Server Error" });
    }
}
