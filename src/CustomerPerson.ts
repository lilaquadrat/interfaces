import { CustomerAccounts } from "./CustomerAccounts"
import { CustomerBase } from "./CustomerBase"

export interface CustomerPerson extends CustomerBase {

  type?: 'person'

  prename?: string

  // birthday?: Date
  gender?: 'm' | 'w' | 'd'

  accounts?: CustomerAccounts[]

  /** the member has chat access; see the chat-list-access plan */
  chat?: boolean

}