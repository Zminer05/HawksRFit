/**
 * Media data class - domain model for media linked to a recommendation/picture.
 */
export class Media {
  mediaID: string;
  recPictureID: string;
  announcements: string;

  constructor(mediaID: string, recPictureID: string, announcements: string) {
    this.mediaID = mediaID;
    this.recPictureID = recPictureID;
    this.announcements = announcements;
  }
}

/** Sample list of Media for testing during implementation. */
export const sampleMedia: Media[] = [
  new Media("media-001", "rec-001", "New workout challenge starts Monday."),
  new Media("media-002", "rec-002", "Gym closure for maintenance on Feb 25."),
  new Media("media-003", "rec-003", "Leaderboard reset at end of month."),
];
