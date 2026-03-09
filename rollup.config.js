import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser"; // default import

export default {
     input: "src/index.js",
     output: [
          {
               file: "dist/dev-motion.js",
               format: "umd",
               name: "DevMotion"
          },
          {
               file: "dist/dev-motion.min.js",
               format: "umd",
               name: "DevMotion",
               plugins: [terser()] // এখানে function call
          }
     ],
     plugins: [resolve()]
};