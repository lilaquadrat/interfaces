/**
 * a link between a keycloak user and an account at an identity provider.
 */
export interface KeycloakFederatedIdentity {

    identityProvider: string

    userId: string

    userName: string

}
