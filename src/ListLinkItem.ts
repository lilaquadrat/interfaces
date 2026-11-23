export interface ListLinkItem {
  /** the url as entered by the user; absolute or relative, not validated as a uri */
  link: string
  /** kind of link, e.g. website, shop or registration */
  type: string
}
