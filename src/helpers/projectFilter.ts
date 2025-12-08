import { test } from '@playwright/test';

/**
 * Allows tests to run ONLY on the given project names.
 * All other projects in the file will be skipped.
 */
// export function runOnlyOnProjects(allowedProjects: string[]) {
//   test.beforeAll(async () => {
//     const projectName = test.info().project.name;
//     if (!allowedProjects.includes(projectName)) {
//       test.skip(true, `This file runs only on these projects: ${allowedProjects.join(', ')}`);
//     }
//   });
// }
