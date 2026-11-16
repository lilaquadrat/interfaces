/**
 * credentials and realm of a keycloak admin client. the admin api is realm scoped and the
 * credentials belong to a service account inside that realm, so one instance serves one realm.
 */
export interface KeycloakAdminOptions {

    /**
     * issuer of the realm the client administers, e.g. `https://auth.lilaquadrat.dev/realms/studio`.
     */
    issuer: string

    /**
     * confidential client with a service account in the target realm.
     */
    clientId?: string

    clientSecret?: string

    /**
     * path to a projected kubernetes service account token used as the client assertion for
     * federated client authentication. re-read on every authentication because the kubelet
     * rotates the file.
     */
    tokenFile?: string

    /**
     * master realm password grant. acceptable for a local rehearsal only.
     */
    adminUser?: string

    adminPassword?: string

}
