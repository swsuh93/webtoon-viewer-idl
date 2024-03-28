/* eslint-disable */

export enum Status {
  PENDING = 0,
  PROCESS = 1,
  COMPLETE = 2,
  UNRECOGNIZED = -1,
}

export function statusFromJSON(object: any): Status {
  switch (object) {
    case 0:
    case "PENDING":
      return Status.PENDING;
    case 1:
    case "PROCESS":
      return Status.PROCESS;
    case 2:
    case "COMPLETE":
      return Status.COMPLETE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return Status.UNRECOGNIZED;
  }
}

export function statusToJSON(object: Status): number {
  switch (object) {
    case Status.PENDING:
      return 0;
    case Status.PROCESS:
      return 1;
    case Status.COMPLETE:
      return 2;
    case Status.UNRECOGNIZED:
    default:
      return -1;
  }
}

export enum ReactionType {
  THINKING = 0,
  GOOD = 1,
  BAD = 2,
  UNRECOGNIZED = -1,
}

export function reactionTypeFromJSON(object: any): ReactionType {
  switch (object) {
    case 0:
    case "THINKING":
      return ReactionType.THINKING;
    case 1:
    case "GOOD":
      return ReactionType.GOOD;
    case 2:
    case "BAD":
      return ReactionType.BAD;
    case -1:
    case "UNRECOGNIZED":
    default:
      return ReactionType.UNRECOGNIZED;
  }
}

export function reactionTypeToJSON(object: ReactionType): number {
  switch (object) {
    case ReactionType.THINKING:
      return 0;
    case ReactionType.GOOD:
      return 1;
    case ReactionType.BAD:
      return 2;
    case ReactionType.UNRECOGNIZED:
    default:
      return -1;
  }
}

export enum FeedbackStatus {
  TODO = 0,
  DONE = 1,
  UNRECOGNIZED = -1,
}

export function feedbackStatusFromJSON(object: any): FeedbackStatus {
  switch (object) {
    case 0:
    case "TODO":
      return FeedbackStatus.TODO;
    case 1:
    case "DONE":
      return FeedbackStatus.DONE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return FeedbackStatus.UNRECOGNIZED;
  }
}

export function feedbackStatusToJSON(object: FeedbackStatus): number {
  switch (object) {
    case FeedbackStatus.TODO:
      return 0;
    case FeedbackStatus.DONE:
      return 1;
    case FeedbackStatus.UNRECOGNIZED:
    default:
      return -1;
  }
}
