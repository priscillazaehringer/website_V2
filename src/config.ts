/**
 * The Field Notes launch switch. While false, the Field Notes home, the archive and
 * every episode/article page stay hidden from Google and out of the sitemap.
 * Set to true on launch day and every Field Notes page opens up at once.
 */
export const FIELD_NOTES_LAUNCHED = false;

/**
 * Where to listen. Fill these in at launch: the Field Notes page then shows platform buttons
 * in place of the "links are coming" line, and a large player under the hero.
 * embed: the show's embed address, e.g. https://open.spotify.com/embed/show/SHOW_ID
 */
export const FIELD_NOTES_SHOW = {
  apple: '',
  spotify: '',
  youtube: '',
  embed: '',
  embedHeight: 352,
};
