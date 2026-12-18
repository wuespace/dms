import { Hono } from "@hono/hono"
import { withUser } from "../middleware/with-user.tsx"
import { withConfig } from "../middleware/with-config.ts"
import { t } from "@wuespace/honolate"

export const dashboardRouter = new Hono()
  .use(withUser, withConfig)

dashboardRouter
  .get("/", (c) =>
    c.render(
      <div class="section">
        <title>{t`Dashboard - WüSpace DMS`}</title>
        <h1 className="title is-1">
          {t`WüSpace DMS`}
        </h1>
        <p className="subtitle is-3">
          {t`Welcome to the Document Management System, ${c.var.user.name}!`}
        </p>
        <div className="block">
          <p>
            {t`You are logged in with the following roles:`}
          </p>
          <div class="tags are-medium">
            {c.var.user.roles.map((role) => (
              <span className="tag" key={role}>{role}</span>
            ))}
          </div>
        </div>
        <p class="block">
          {t`Note that the permissions depend on the roles you have. You may not be able to see all the features.`}
        </p>
        <p className="block">
          {t`Your (${c.var.user.name}'s) user ID is ${(
            <code>{c.var.user.id}</code>
          )}.`}
        </p>
        <p className="block">
          <a href="/logout" className="button">{t`Logout`}</a>
        </p>
      </div>,
    ))
