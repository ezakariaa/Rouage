import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      // Bootstrap 5.3 utilise encore @import : on masque ces avertissements.
      scss: { silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"] },
    },
  },
});
