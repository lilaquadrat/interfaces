import { BasicData } from "./BasicData";
import { List } from "./List";
import { ListCategoryOption } from "./ListCategoryOption";
import { ListParticipants } from "./ListParticipants";

/**
 * a list entry together with the list it belongs to, restricted to the fields
 * an entry view shows; everything else on the list stays internal.
 */
export type ListParticipantWithList = BasicData<ListParticipants> & {

  list: Pick<List, '_id' | 'name' | 'description' | 'location' | 'start' | 'end' | 'state' | 'links'> & {

    /** reduced to what resolves the entry's `category` to a label */
    categories?: ListCategoryOption[]

  }

}
