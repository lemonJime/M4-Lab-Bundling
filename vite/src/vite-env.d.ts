// Con esto hacemos una importación de los tipos de ViewTransition.client.ts
/// <reference types="vite/client"/> 

// Extendemos ImportMetaEnv para especificar nuestras variables de entorno al aplicar el autocompletado
interface ImportMetaEnv {
    readonly VITE_CLAVE : string;
}