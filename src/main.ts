import { getWorkshops } from "./services/workshop.service.js";

// Workshop data lives in its own file so it can be reused or swapped later.
// The service function is separate so the way we fetch workshops can change
// (e.g. from a database) without touching the rest of the app.

const workshops = getWorkshops();
console.log(workshops);

// npx tsc compiles all TypeScript files according to tsconfig.json
// and writes the resulting JavaScript into the dist/ folder.
// node dist/main.js then runs the already-compiled JavaScript version.