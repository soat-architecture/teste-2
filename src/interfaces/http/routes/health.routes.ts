import {Router, type Request, type Response} from "express";
import {checkSystemHealth} from '../../../application/checkSystemHealth'

export function healthRoutes(): Router {
    const router = Router()
    router.get("/", async (req: Request, res: Response) => {
        await checkSystemHealth(req, res)
    });
    return router;
}