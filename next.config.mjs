import { fileURLToPath } from "url";
import path from "path";

// Recreate __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
  // Turbopack config lives at the top level in Next 16.x
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
