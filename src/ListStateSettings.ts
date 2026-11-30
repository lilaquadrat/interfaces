export interface ListStateSettings {
  /** allow participants in this state to use the member chat */
  chat?: boolean
  /** a participant in this state may open a direct conversation */
  startChat?: boolean
  /** a participant in this state may open a group conversation */
  startGroupChat?: boolean
}
