import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Sans les globales de Vitest, Testing Library ne nettoie pas le DOM d'elle-même.
afterEach(cleanup);
