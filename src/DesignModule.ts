import { AvailableVariant, EditorMode } from "./AvailableVariant"
import { ModuleAudience } from "./ModuleAudience"

export interface DesignModule {
  name: string,
  /**
  * the audience a module is meant for, absent means public
  */
  audience?: ModuleAudience[],
  /**
  * helps complex modules like contact.module for show different states like the form and the sucess content after submitting the form
  *
  * only available in editor mode 
  */
  editor: {
    modes: EditorMode[]
  },
  variants: AvailableVariant[],
  additionalData?: Record<string, unknown>
  component: () => void
}
