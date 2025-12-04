export default () => ({
    app: {
        port: parseInt(process.env.PORT!, 10),
        env: process.env.ENV!,
        nodeOptions: process.env.NODE_OPTIONS!,
    },
    cors: {
        allowedOrigins: process.env.ALLOWED_ORIGINS?.split(','),
    },
    jwt: {
        secret: process.env.JWT_SECRET!,
    },
    writerDB: {
        schema: process.env.WRITER_DB_SCHEMA!,
        username: process.env.WRITER_DB_USERNAME!,
        password: process.env.WRITER_DB_PASSWORD!,
        hostname: process.env.WRITER_DB_HOSTNAME!,
        pool: {
            min: parseInt(process.env.WRITER_DB_POOL_MIN!, 10),
            max: parseInt(process.env.WRITER_DB_POOL_MAX!, 10),
            acquire: parseInt(process.env.WRITER_DB_POOL_ACQUIRE!, 10),
            idle: parseInt(process.env.WRITER_DB_POOL_IDLE!, 10),
        },
    },
    readerDB: {
        schema: process.env.READER_DB_SCHEMA!,
        username: process.env.READER_DB_USERNAME!,
        password: process.env.READER_DB_PASSWORD!,
        hostname: process.env.READER_DB_HOSTNAME!,
        pool: {
            min: parseInt(process.env.READER_DB_POOL_MIN!, 10),
            max: parseInt(process.env.READER_DB_POOL_MAX!, 10),
            acquire: parseInt(process.env.READER_DB_POOL_ACQUIRE!, 10),
            idle: parseInt(process.env.READER_DB_POOL_IDLE!, 10),
        },
    },
});

