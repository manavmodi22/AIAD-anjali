// This file must be imported FIRST to load environment variables
// before any other modules that depend on them
import dotenv from 'dotenv';
import path from 'path';

// Load .env from project root (parent directory)
// When running with tsx, __dirname points to src/
// When running compiled code, __dirname points to dist/
const envPath = path.resolve(__dirname, '../../.env');
dotenv.config({ path: envPath });

// Export to ensure this module is evaluated
export {};

