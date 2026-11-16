/**
 * the writable fields of a keycloak user.
 */
export interface KeycloakUserRepresentation {

    username?: string

    email?: string

    emailVerified?: boolean

    enabled?: boolean

    firstName?: string

    lastName?: string

    requiredActions?: string[]

    attributes?: Record<string, string[]>

}
