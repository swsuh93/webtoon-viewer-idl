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

export enum Reaction {
  GOOD = 0,
  CHECK = 1,
  BAD = 2,
  THINKING = 3,
  UNRECOGNIZED = -1,
}

export function reactionFromJSON(object: any): Reaction {
  switch (object) {
    case 0:
    case "GOOD":
      return Reaction.GOOD;
    case 1:
    case "CHECK":
      return Reaction.CHECK;
    case 2:
    case "BAD":
      return Reaction.BAD;
    case 3:
    case "THINKING":
      return Reaction.THINKING;
    case -1:
    case "UNRECOGNIZED":
    default:
      return Reaction.UNRECOGNIZED;
  }
}

export function reactionToJSON(object: Reaction): string {
  switch (object) {
    case Reaction.GOOD:
      return "GOOD";
    case Reaction.CHECK:
      return "CHECK";
    case Reaction.BAD:
      return "BAD";
    case Reaction.THINKING:
      return "THINKING";
    case Reaction.UNRECOGNIZED:
    default:
      return "UNRECOGNIZED";
  }
}
