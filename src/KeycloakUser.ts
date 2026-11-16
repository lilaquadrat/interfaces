/**
 * a user as the keycloak admin api returns it from a lookup or a list.
 */
export interface KeycloakUser {

    id: string

    username?: string

    email?: string

    enabled?: boolean

    emailVerified?: boolean

}
