import { ConfigPurpose } from '../configs/config.model';

export interface AppConfig {
    port: number;
    env: string;
    nodeOptions: string;
}

export interface CorsConfig {
    allowedOrigins: string[];
}

export interface DatabaseWriterConfig {
    schema: string;
    username: string;
    password: string;
    hostname: string;
    pool: {
        min: number;
        max: number;
        acquire: number;
        idle: number;
    };
}

export interface DatabaseReaderConfig {
    schema: string;
    username: string;
    password: string;
    hostname: string;
    pool: {
        min: number;
        max: number;
        acquire: number;
        idle: number;
    };
}

export interface JwtConfig {
    secret: string;
}

export interface DatabaseConfig {
    writer: DatabaseWriterConfig;
    reader: DatabaseReaderConfig;
}

export interface DynamicConfig {
    [key: string]: any;
}

export interface ApplicationConfiguration {
    app: AppConfig;
    cors: CorsConfig;
    writer: DatabaseWriterConfig;
    reader: DatabaseReaderConfig;
    jwt: JwtConfig;
    dynamic?: DynamicConfig;
}

