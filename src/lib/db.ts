import { Pool } from "pg";

export const db = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_TGvhIx89rFuQ@ep-noisy-glitter-az7thtev-pooler.c-3.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});
