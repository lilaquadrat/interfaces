/**
 * the endpoints every environment provides and every project in it shares.
 */
export interface Endpoints {

    /**
     * base url of the studio api.
     */
    api: string

    /**
     * base url of the media api.
     */
    media: string

    /**
     * publicly reachable cdn base for assets.
     */
    cdn: string

    /**
     * cdn base for access protected files.
     */
    secure: string

    /**
     * base url of the chat api, e.g. `https://chat.lilaquadrat.dev`.
     * omitted when the environment does not run chat.
     */
    chat?: string

    /**
     * websocket base of the chat service, e.g. `wss://chat-ws.lilaquadrat.dev`.
     */
    websocket?: string

    /**
     * base url of the studio-push api.
     */
    push?: string

}