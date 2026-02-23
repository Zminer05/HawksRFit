/**
 * Media - domain model for media linked to a recommendation/picture.
 */
export interface Media {
  mediaID: string;
  recPictureID: string;
  announcements: string;
}

/** Sample list of Media for testing during implementation. */
export const sampleMedia: Media[] = [
  {
    mediaID: "media-001",
    recPictureID: "rec-001",
    announcements: "New workout challenge starts Monday.",
  },
  {
    mediaID: "media-002",
    recPictureID: "rec-002",
    announcements: "Gym closure for maintenance on Feb 25.",
  },
  {
    mediaID: "media-003",
    recPictureID: "rec-003",
    announcements: "Leaderboard reset at end of month.",
  },
];
