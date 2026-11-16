/**
 * a keycloak client as the admin api reads and writes it.
 */
export interface KeycloakClientRepresentation {

    /**
     * internal keycloak id. assigned by keycloak, absent on create.
     */
    id?: string

    /**
     * the client id the browser logs in with, e.g. `company-project`.
     */
    clientId?: string

    name?: string

    description?: string

    enabled?: boolean

    /**
     * public clients have no secret and are used from the browser.
     */
    publicClient?: boolean

    standardFlowEnabled?: boolean

    implicitFlowEnabled?: boolean

    directAccessGrantsEnabled?: boolean

    serviceAccountsEnabled?: boolean

    protocol?: string

    rootUrl?: string

    baseUrl?: string

    redirectUris?: string[]

    webOrigins?: string[]

    attributes?: Record<string, string>

}
