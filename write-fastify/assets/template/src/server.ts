import { app } from "@/app";
import { env } from "@/env";

app.listen({ port: env.PORT, host: "0.0.0.0" }).then(() => {
	app.log.info(`🔥 HTTP server running at http://localhost:${env.PORT}`);
});
