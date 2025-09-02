import { Hono } from "hono";
import { apply } from "vike-server/hono";
import { serve } from "vike-server/hono/serve";

const app = new Hono();

const startServer = async () => {
  apply(app, {});
  return serve(app, {});
};

export default startServer();
