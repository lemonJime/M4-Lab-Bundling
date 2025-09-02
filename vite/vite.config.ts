import { defineConfig } from "vite";
import checker from "vite-plugin-checker";
import {analyzer} from "vite-bundle-analyzer";

export default defineConfig({
    plugins: [checker({
        typescript: true // Configuramos con TypeScript y nos permite detectar errores tanto por consola como en el overlay al arrancar la aplicación
    }), analyzer()],
});