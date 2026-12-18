import { Hono } from "@hono/hono"
import { withConfig } from "../../middleware/with-config.ts"
import { withDB } from "../../middleware/with-db.ts"
import { withUser } from "../../middleware/with-user.tsx"
import { withFolder } from "./middleware/with-folder.ts"
import { withRegister } from "./middleware/with-register.ts"
import { CabinetPage } from "./pages/CabinetPage.tsx"
import { FolderDocumentsPage } from "./pages/FolderDocumentsPage.tsx"
import { FolderPage } from "./pages/FolderPage.tsx"
import { RegisterPage } from "./pages/RegisterPage.tsx"

export const fileRouter = new Hono()
  .use(withConfig, withUser)

fileRouter.get("/", CabinetPage)
fileRouter.get("/:folder", withDB, withFolder, FolderPage)
// Must be registered before `/:folder/:register`
fileRouter.get("/:folder/all", withDB, withFolder, FolderDocumentsPage)
fileRouter.get(
  "/:folder/:register",
  withDB,
  withFolder,
  withRegister,
  RegisterPage,
)
