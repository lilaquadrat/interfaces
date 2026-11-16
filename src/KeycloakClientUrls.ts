/**
 * the urls a keycloak client allows. every field is optional: a field that is passed is
 * replaced, an omitted field keeps its current value.
 */
export interface KeycloakClientUrls {

    /**
     * valid redirect uris the browser may return to after login.
     */
    redirectUris?: string[]

    /**
     * origins allowed to call the token endpoint from a browser.
     */
    webOrigins?: string[]

    /**
     * uris the browser may return to after logout. stored in the client attribute
     * `post.logout.redirect.uris`, not in an array of its own.
     */
    logoutUris?: string[]

}
