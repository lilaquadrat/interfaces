/**
 * the keycloak realms studio writes to. staff and machine clients live in `studio`, end users of
 * customer projects in `customers`.
 */
export type KeycloakRealm = 'studio' | 'customers';
