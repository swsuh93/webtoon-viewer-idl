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

export enum FeedbackAreaShape {
  RECT = 0,
  UNRECOGNIZED = -1,
}

export function feedbackAreaShapeFromJSON(object: any): FeedbackAreaShape {
  switch (object) {
    case 0:
    case "RECT":
      return FeedbackAreaShape.RECT;
    case -1:
    case "UNRECOGNIZED":
    default:
      return FeedbackAreaShape.UNRECOGNIZED;
  }
}

export function feedbackAreaShapeToJSON(object: FeedbackAreaShape): number {
  switch (object) {
    case FeedbackAreaShape.RECT:
      return 0;
    case FeedbackAreaShape.UNRECOGNIZED:
    default:
      return -1;
  }
}

export enum FeedbackDrawingType {
  EXCALIDRAW = 0,
  UNRECOGNIZED = -1,
}

export function feedbackDrawingTypeFromJSON(object: any): FeedbackDrawingType {
  switch (object) {
    case 0:
    case "EXCALIDRAW":
      return FeedbackDrawingType.EXCALIDRAW;
    case -1:
    case "UNRECOGNIZED":
    default:
      return FeedbackDrawingType.UNRECOGNIZED;
  }
}

export function feedbackDrawingTypeToJSON(object: FeedbackDrawingType): number {
  switch (object) {
    case FeedbackDrawingType.EXCALIDRAW:
      return 0;
    case FeedbackDrawingType.UNRECOGNIZED:
    default:
      return -1;
  }
}

export enum FeedbackTargetTable {
  PAGE_PROCESS_OUTPUT = 0,
  UNRECOGNIZED = -1,
}

export function feedbackTargetTableFromJSON(object: any): FeedbackTargetTable {
  switch (object) {
    case 0:
    case "PAGE_PROCESS_OUTPUT":
      return FeedbackTargetTable.PAGE_PROCESS_OUTPUT;
    case -1:
    case "UNRECOGNIZED":
    default:
      return FeedbackTargetTable.UNRECOGNIZED;
  }
}

export function feedbackTargetTableToJSON(object: FeedbackTargetTable): number {
  switch (object) {
    case FeedbackTargetTable.PAGE_PROCESS_OUTPUT:
      return 0;
    case FeedbackTargetTable.UNRECOGNIZED:
    default:
      return -1;
  }
}

export enum PostSearchTarget {
  TITLE = 0,
  CONTENTS = 1,
  TITLE_CONTENTS = 2,
  UNRECOGNIZED = -1,
}

export function postSearchTargetFromJSON(object: any): PostSearchTarget {
  switch (object) {
    case 0:
    case "TITLE":
      return PostSearchTarget.TITLE;
    case 1:
    case "CONTENTS":
      return PostSearchTarget.CONTENTS;
    case 2:
    case "TITLE_CONTENTS":
      return PostSearchTarget.TITLE_CONTENTS;
    case -1:
    case "UNRECOGNIZED":
    default:
      return PostSearchTarget.UNRECOGNIZED;
  }
}

export function postSearchTargetToJSON(object: PostSearchTarget): number {
  switch (object) {
    case PostSearchTarget.TITLE:
      return 0;
    case PostSearchTarget.CONTENTS:
      return 1;
    case PostSearchTarget.TITLE_CONTENTS:
      return 2;
    case PostSearchTarget.UNRECOGNIZED:
    default:
      return -1;
  }
}

export enum CategoryType {
  CATEGORY_TYPE_POST = 0,
  UNRECOGNIZED = -1,
}

export function categoryTypeFromJSON(object: any): CategoryType {
  switch (object) {
    case 0:
    case "CATEGORY_TYPE_POST":
      return CategoryType.CATEGORY_TYPE_POST;
    case -1:
    case "UNRECOGNIZED":
    default:
      return CategoryType.UNRECOGNIZED;
  }
}

export function categoryTypeToJSON(object: CategoryType): number {
  switch (object) {
    case CategoryType.CATEGORY_TYPE_POST:
      return 0;
    case CategoryType.UNRECOGNIZED:
    default:
      return -1;
  }
}

export enum CommentTarget {
  COMMENT_TARGET_POST = 0,
  UNRECOGNIZED = -1,
}

export function commentTargetFromJSON(object: any): CommentTarget {
  switch (object) {
    case 0:
    case "COMMENT_TARGET_POST":
      return CommentTarget.COMMENT_TARGET_POST;
    case -1:
    case "UNRECOGNIZED":
    default:
      return CommentTarget.UNRECOGNIZED;
  }
}

export function commentTargetToJSON(object: CommentTarget): number {
  switch (object) {
    case CommentTarget.COMMENT_TARGET_POST:
      return 0;
    case CommentTarget.UNRECOGNIZED:
    default:
      return -1;
  }
}
