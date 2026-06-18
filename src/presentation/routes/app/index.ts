import { Router, Request, Response } from "express";
import menu from "../../../../config/menu.json"

const appRouter = Router();

menu.menus.forEach(menuItem => {
    menuItem.submenus.forEach(sub => {

        appRouter.get(sub.rota, (req: Request, res: Response) => {
            res.render(sub.view, {
                menu: menu.menus
            })
        })
    })
})

export { appRouter };
