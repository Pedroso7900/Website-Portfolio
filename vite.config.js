import { viteSingleFile } from "vite-plugin-singlefile";
export default { esbuild: { jsx: "automatic" }, plugins: [viteSingleFile()] };
