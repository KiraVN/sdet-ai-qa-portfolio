export type DocSection = 'getting-started' | 'writing-tests' | 'locators';

export interface DocNavTarget {
  readonly id: DocSection;
  readonly linkName: string;
  readonly expectedUrlPattern: RegExp;
  readonly expectedHeading: string;
}