const http = require("http");

const { EnvironmentConfig } = require("./src/config/env");
const { Application } = require("./src/app");

async function bootstrap() {
    const env = EnvironmentConfig.load();
    console.info(`[${env.app.name}] feature branch bootstrap trace enabled.`);
    const application = new Application({ env });
    const expressApp = await application.initialize();
    const server = http.createServer(expressApp);

    server.listen(env.port, () => {
        console.log(
            `[${env.app.name}] listening on port ${env.port} using ${env.db.driver} repository`,
        );
    });

    const shutdown = async (signal) => {
        console.log(`${signal} received. Closing server gracefully.`);

        server.close(async () => {
            try {
                await application.close();
                process.exit(0);
            } catch (error) {
                console.error("Failed to close application cleanly.", error);
                process.exit(1);
            }
        });

        setTimeout(() => {
            console.error("Graceful shutdown timed out.");
            process.exit(1);
        }, 10000).unref();
    };

    ["SIGINT", "SIGTERM"].forEach((signal) => {
        process.on(signal, () => {
            void shutdown(signal);
        });
    });
}

bootstrap().catch((error) => {
    console.error("Failed to bootstrap application.", error);
    process.exit(1);
});
