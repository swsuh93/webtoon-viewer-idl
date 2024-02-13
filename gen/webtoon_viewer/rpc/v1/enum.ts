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

export function statusToJSON(object: Status): string {
  switch (object) {
    case Status.PENDING:
      return "PENDING";
    case Status.PROCESS:
      return "PROCESS";
    case Status.COMPLETE:
      return "COMPLETE";
    case Status.UNRECOGNIZED:
    default:
      return "UNRECOGNIZED";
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

export function reactionTypeToJSON(object: ReactionType): string {
  switch (object) {
    case ReactionType.THINKING:
      return "THINKING";
    case ReactionType.GOOD:
      return "GOOD";
    case ReactionType.BAD:
      return "BAD";
    case ReactionType.UNRECOGNIZED:
    default:
      return "UNRECOGNIZED";
  }
}
