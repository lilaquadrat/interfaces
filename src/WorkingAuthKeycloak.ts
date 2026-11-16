import type { EnvironmentAuthKeycloak } from './EnvironmentAuthKeycloak';

/**
 * keycloak settings the frontend needs to log in, taken from the environment.
 *
 * the client id is not part of the environment: every project has its own client, named
 * `<company>-<project>`.
 */
export type WorkingAuthKeycloak = Pick<EnvironmentAuthKeycloak, 'url' | 'realm'> & {
  provider: 'keycloak'
  clientId: string
};
