/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Timestamp } from "../../../google/protobuf/timestamp";
import {
  FeedbackAreaShape,
  feedbackAreaShapeFromJSON,
  feedbackAreaShapeToJSON,
  FeedbackDrawingType,
  feedbackDrawingTypeFromJSON,
  feedbackDrawingTypeToJSON,
  FeedbackStatus,
  feedbackStatusFromJSON,
  feedbackStatusToJSON,
  FeedbackTargetTable,
  feedbackTargetTableFromJSON,
  feedbackTargetTableToJSON,
  ReactionType,
  reactionTypeFromJSON,
  reactionTypeToJSON,
  Status,
  statusFromJSON,
  statusToJSON,
} from "./enum";

export interface User {
  id: number;
  /** 로그인 아이디 */
  email: string;
  /** 회원 닉네임 */
  nickname: string;
}

export interface Project {
  /** 프로젝트 id */
  id: number;
  /** 프로젝트 이름 */
  name: string;
  /** 프로젝트 약어 */
  abbreviation: string;
  /** 프로젝트 썸네일 */
  thumbnail: string;
}

export interface ProjectDetail {
  /** 프로젝트 ID */
  id: number;
  /** 프로젝트 이름 */
  name: string;
  /** 프로젝트 약어 */
  abbreviation: string;
  /** 프로젝트 썸네일 */
  thumbnail: string;
  /** 프로젝트에 등록 된 회차 수 */
  totalEpisodeCount: number;
  /** 프로젝트에 등록 된 공정 별 진행 상황(완료) */
  projectProcesses: ProjectProcess[];
}

export interface ProjectProcess {
  /** 공정 이름 */
  name: string;
  /** 완료된 공정 개수 */
  completeCount: number;
}

export interface Episode {
  id: number;
  name: string;
  status: Status;
}

export interface EpisodeDetail {
  id: number;
  name: string;
  status: Status;
  /** 회차 페이지내 컷 수 합 */
  totalCutCount: number;
  /** 회차 완료 시간(완료 된 경우) */
  completeTime?:
    | Date
    | undefined;
  /** 회차에 등록 된 공정 별 진행 상황(완료 기준) */
  episodeProcesses: EpisodeProcessStatus[];
  /** 회차 페이지 수 합 */
  totalPageCount: number;
}

export interface EpisodeProcess {
  episodeProcessId: number;
  /** 공정 이름 */
  name: string;
}

export interface EpisodeProcessStatus {
  episodeProcessId: number;
  /** 공정 이름 */
  name: string;
  /** 완료된 공정별 페이지 개수 */
  completePageCount: number;
}

export interface EpisodeViewHistory {
  /** 뷰 히스토리 ID */
  id: number;
  /** 뷰 히스토리에 추가 된 유저 닉네임 */
  nickname: string;
  /** 뷰 히스토리 수정 시간 */
  updateTime: Date | undefined;
}

export interface EpisodePageProcess {
  /** 페이지-공정 ID */
  id: number;
  /** 페이지-공정 상태 */
  status: Status;
  /** 페이지 공정 이름 */
  name: string;
}

export interface EpisodePageProcessDetail {
  /** 페이지-공정 ID */
  id: number;
  /** 페이지-공정 상태 */
  status: Status;
  /** 에피소드-공정 ID */
  episodeProcessId: number;
  /** 페이지 공정 이름 */
  name: string;
  /** 최신 버전의 페이지-공정-아웃풋 목록 */
  pageProcessOutputDetails: PageProcessOutputDetail[];
  /** 현재 View 상태 */
  isView?:
    | boolean
    | undefined;
  /** 페이지-공정 순서 */
  rating: number;
}

export interface EpisodePage {
  id: number;
  /** 회차 페이지 순서 */
  rating: number;
  /** 회차 페이지 상태 */
  status: Status;
  /** 회차 페이지 컷 수 */
  cutCount?: number | undefined;
}

export interface EpisodePageDetail {
  /** 회차 페이지 ID */
  id: number;
  /** 회차 페이지 순서 */
  rating: number;
  /** 회차 페이지 상태 */
  status: Status;
  /** 회차 페이지 컷 수 */
  cutCount?:
    | number
    | undefined;
  /** 작업중인 공정 수 */
  pendingEpisodeProcessCount: number;
  /** 완료된 공정 수 */
  completeEpisodeProcessCount: number;
  /** 포함된 페이지 공정 */
  episodePageProcessDetails: EpisodePageProcessDetail[];
  /** 현재 View 상태 */
  isView?: boolean | undefined;
}

export interface PageProcessOutput {
  /** 페이지-공정-아웃풋 ID */
  id: number;
  /** 페이지-공정-아웃풋 버전 */
  version: number;
  /** 페이지-공정-아웃풋 이미지 key & url */
  image: string;
  /** 파일명 */
  filename: string;
}

export interface PageProcessOutputDetail {
  /** 페이지-공정-아웃풋 ID */
  id: number;
  /** 페이지-공정-아웃풋 버전 */
  version: number;
  /** 페이지-공정-아웃풋 이미지 key & url */
  image: string;
  /** 파일명 */
  filename: string;
  myReaction?:
    | OutputReaction
    | undefined;
  /** 해당 페이지-공정-아웃풋 리액션 목록 */
  outputReactionStatistics: OutputReactionStatistic[];
  /** 현재 View 상태 */
  isView?: boolean | undefined;
  latestVersion: boolean;
}

export interface OutputReaction {
  id: number;
  /** 리액션 타입 */
  reactionType: ReactionType;
}

export interface OutputReactionStatistic {
  reactionType: ReactionType;
  reactionCount: number;
}

export interface PublishLink {
  id: number;
  /** 만료 되는 일자 */
  expireTime: string;
  password: string;
}

export interface Feedback {
  id: number;
  creator:
    | User
    | undefined;
  /** Feedback 용 Status Enum */
  status: FeedbackStatus;
  message: string;
  createTime:
    | Date
    | undefined;
  /** Feedback 용 좌표 정보 */
  feedbackArea:
    | FeedbackArea
    | undefined;
  /** Feedback 타겟 정보 */
  feedbackTarget:
    | FeedbackTargetDetail
    | undefined;
  /** Feedback drawing 정보 */
  feedbackDrawing?: FeedbackDrawing | undefined;
  solver?: User | undefined;
}

/** Feedback 좌표 정보 */
export interface FeedbackArea {
  shape: FeedbackAreaShape;
  coords: string;
  areaImage: string;
}

/** Feedback 그림 정보 */
export interface FeedbackDrawing {
  type: FeedbackDrawingType;
  drawingImage: string;
  drawingFile: string;
}

/** Feedback 타겟 정보 */
export interface FeedbackTarget {
  targetTable: FeedbackTargetTable;
  targetId: number;
}

export interface FeedbackTargetDetail {
  targetTable: FeedbackTargetTable;
  targetId: number;
  project?: Project | undefined;
  episode?: Episode | undefined;
  episodePage?: EpisodePage | undefined;
  episodeProcess?: EpisodeProcess | undefined;
  pageProcessOutput?: PageProcessOutput | undefined;
}

/** 게시글 */
export interface Post {
  id: number;
  project: Project | undefined;
  writer: User | undefined;
  postCategory: PostCategory | undefined;
  title: string;
  /** (parent + child) */
  commentCount: number;
  hasFile: boolean;
  createTime: Date | undefined;
}

export interface PostDetail {
  id: number;
  project: Project | undefined;
  writer: User | undefined;
  postCategory: PostCategory | undefined;
  title: string;
  contents: string;
  /** 없는 경우 빈 배열 */
  postFile: PostFile[];
  createTime: Date | undefined;
}

/** 게시글 카테고리 */
export interface PostCategory {
  id: number;
  name: string;
}

/** 게시글 첨부파일 */
export interface PostFile {
  id: number;
  name: string;
  url: string;
}

/** 게시글 댓글 */
export interface PostComment {
  id: number;
  postId: number;
  postCommentId?: number | undefined;
  level: number;
  message: string;
  createTime: Date | undefined;
}

/** 게시글 상위 댓글 */
export interface ParentPostComment {
  parentPostComment: PostComment | undefined;
  childPostComments: PostComment[];
}

function createBaseUser(): User {
  return { id: 0, email: "", nickname: "" };
}

export const User = {
  encode(message: User, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.email !== "") {
      writer.uint32(18).string(message.email);
    }
    if (message.nickname !== "") {
      writer.uint32(26).string(message.nickname);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): User {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUser();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.email = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.nickname = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): User {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      email: isSet(object.email) ? globalThis.String(object.email) : "",
      nickname: isSet(object.nickname) ? globalThis.String(object.nickname) : "",
    };
  },

  toJSON(message: User): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.email !== undefined) {
      obj.email = message.email;
    }
    if (message.nickname !== undefined) {
      obj.nickname = message.nickname;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<User>, I>>(base?: I): User {
    return User.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<User>, I>>(object: I): User {
    const message = createBaseUser();
    message.id = object.id ?? 0;
    message.email = object.email ?? "";
    message.nickname = object.nickname ?? "";
    return message;
  },
};

function createBaseProject(): Project {
  return { id: 0, name: "", abbreviation: "", thumbnail: "" };
}

export const Project = {
  encode(message: Project, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.abbreviation !== "") {
      writer.uint32(26).string(message.abbreviation);
    }
    if (message.thumbnail !== "") {
      writer.uint32(34).string(message.thumbnail);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): Project {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseProject();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.abbreviation = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.thumbnail = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): Project {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      abbreviation: isSet(object.abbreviation) ? globalThis.String(object.abbreviation) : "",
      thumbnail: isSet(object.thumbnail) ? globalThis.String(object.thumbnail) : "",
    };
  },

  toJSON(message: Project): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.abbreviation !== undefined) {
      obj.abbreviation = message.abbreviation;
    }
    if (message.thumbnail !== undefined) {
      obj.thumbnail = message.thumbnail;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<Project>, I>>(base?: I): Project {
    return Project.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<Project>, I>>(object: I): Project {
    const message = createBaseProject();
    message.id = object.id ?? 0;
    message.name = object.name ?? "";
    message.abbreviation = object.abbreviation ?? "";
    message.thumbnail = object.thumbnail ?? "";
    return message;
  },
};

function createBaseProjectDetail(): ProjectDetail {
  return { id: 0, name: "", abbreviation: "", thumbnail: "", totalEpisodeCount: 0, projectProcesses: [] };
}

export const ProjectDetail = {
  encode(message: ProjectDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.abbreviation !== "") {
      writer.uint32(26).string(message.abbreviation);
    }
    if (message.thumbnail !== "") {
      writer.uint32(34).string(message.thumbnail);
    }
    if (message.totalEpisodeCount !== 0) {
      writer.uint32(40).int32(message.totalEpisodeCount);
    }
    for (const v of message.projectProcesses) {
      ProjectProcess.encode(v!, writer.uint32(50).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ProjectDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseProjectDetail();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.abbreviation = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.thumbnail = reader.string();
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }

          message.totalEpisodeCount = reader.int32();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.projectProcesses.push(ProjectProcess.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ProjectDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      abbreviation: isSet(object.abbreviation) ? globalThis.String(object.abbreviation) : "",
      thumbnail: isSet(object.thumbnail) ? globalThis.String(object.thumbnail) : "",
      totalEpisodeCount: isSet(object.totalEpisodeCount) ? globalThis.Number(object.totalEpisodeCount) : 0,
      projectProcesses: globalThis.Array.isArray(object?.projectProcesses)
        ? object.projectProcesses.map((e: any) => ProjectProcess.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ProjectDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.abbreviation !== undefined) {
      obj.abbreviation = message.abbreviation;
    }
    if (message.thumbnail !== undefined) {
      obj.thumbnail = message.thumbnail;
    }
    if (message.totalEpisodeCount !== undefined) {
      obj.totalEpisodeCount = Math.round(message.totalEpisodeCount);
    }
    if (message.projectProcesses?.length) {
      obj.projectProcesses = message.projectProcesses.map((e) => ProjectProcess.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ProjectDetail>, I>>(base?: I): ProjectDetail {
    return ProjectDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ProjectDetail>, I>>(object: I): ProjectDetail {
    const message = createBaseProjectDetail();
    message.id = object.id ?? 0;
    message.name = object.name ?? "";
    message.abbreviation = object.abbreviation ?? "";
    message.thumbnail = object.thumbnail ?? "";
    message.totalEpisodeCount = object.totalEpisodeCount ?? 0;
    message.projectProcesses = object.projectProcesses?.map((e) => ProjectProcess.fromPartial(e)) || [];
    return message;
  },
};

function createBaseProjectProcess(): ProjectProcess {
  return { name: "", completeCount: 0 };
}

export const ProjectProcess = {
  encode(message: ProjectProcess, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.name !== "") {
      writer.uint32(10).string(message.name);
    }
    if (message.completeCount !== 0) {
      writer.uint32(16).int32(message.completeCount);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ProjectProcess {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseProjectProcess();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.name = reader.string();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.completeCount = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ProjectProcess {
    return {
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      completeCount: isSet(object.completeCount) ? globalThis.Number(object.completeCount) : 0,
    };
  },

  toJSON(message: ProjectProcess): unknown {
    const obj: any = {};
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.completeCount !== undefined) {
      obj.completeCount = Math.round(message.completeCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ProjectProcess>, I>>(base?: I): ProjectProcess {
    return ProjectProcess.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ProjectProcess>, I>>(object: I): ProjectProcess {
    const message = createBaseProjectProcess();
    message.name = object.name ?? "";
    message.completeCount = object.completeCount ?? 0;
    return message;
  },
};

function createBaseEpisode(): Episode {
  return { id: 0, name: "", status: 0 };
}

export const Episode = {
  encode(message: Episode, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): Episode {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisode();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.status = reader.int32() as any;
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): Episode {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
    };
  },

  toJSON(message: Episode): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<Episode>, I>>(base?: I): Episode {
    return Episode.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<Episode>, I>>(object: I): Episode {
    const message = createBaseEpisode();
    message.id = object.id ?? 0;
    message.name = object.name ?? "";
    message.status = object.status ?? 0;
    return message;
  },
};

function createBaseEpisodeDetail(): EpisodeDetail {
  return {
    id: 0,
    name: "",
    status: 0,
    totalCutCount: 0,
    completeTime: undefined,
    episodeProcesses: [],
    totalPageCount: 0,
  };
}

export const EpisodeDetail = {
  encode(message: EpisodeDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    if (message.totalCutCount !== 0) {
      writer.uint32(32).int32(message.totalCutCount);
    }
    if (message.completeTime !== undefined) {
      Timestamp.encode(toTimestamp(message.completeTime), writer.uint32(42).fork()).ldelim();
    }
    for (const v of message.episodeProcesses) {
      EpisodeProcessStatus.encode(v!, writer.uint32(50).fork()).ldelim();
    }
    if (message.totalPageCount !== 0) {
      writer.uint32(56).int32(message.totalPageCount);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodeDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodeDetail();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.status = reader.int32() as any;
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.totalCutCount = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.completeTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.episodeProcesses.push(EpisodeProcessStatus.decode(reader, reader.uint32()));
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }

          message.totalPageCount = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodeDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      totalCutCount: isSet(object.totalCutCount) ? globalThis.Number(object.totalCutCount) : 0,
      completeTime: isSet(object.completeTime) ? fromJsonTimestamp(object.completeTime) : undefined,
      episodeProcesses: globalThis.Array.isArray(object?.episodeProcesses)
        ? object.episodeProcesses.map((e: any) => EpisodeProcessStatus.fromJSON(e))
        : [],
      totalPageCount: isSet(object.totalPageCount) ? globalThis.Number(object.totalPageCount) : 0,
    };
  },

  toJSON(message: EpisodeDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    if (message.totalCutCount !== undefined) {
      obj.totalCutCount = Math.round(message.totalCutCount);
    }
    if (message.completeTime !== undefined) {
      obj.completeTime = message.completeTime.toISOString();
    }
    if (message.episodeProcesses?.length) {
      obj.episodeProcesses = message.episodeProcesses.map((e) => EpisodeProcessStatus.toJSON(e));
    }
    if (message.totalPageCount !== undefined) {
      obj.totalPageCount = Math.round(message.totalPageCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodeDetail>, I>>(base?: I): EpisodeDetail {
    return EpisodeDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodeDetail>, I>>(object: I): EpisodeDetail {
    const message = createBaseEpisodeDetail();
    message.id = object.id ?? 0;
    message.name = object.name ?? "";
    message.status = object.status ?? 0;
    message.totalCutCount = object.totalCutCount ?? 0;
    message.completeTime = object.completeTime ?? undefined;
    message.episodeProcesses = object.episodeProcesses?.map((e) => EpisodeProcessStatus.fromPartial(e)) || [];
    message.totalPageCount = object.totalPageCount ?? 0;
    return message;
  },
};

function createBaseEpisodeProcess(): EpisodeProcess {
  return { episodeProcessId: 0, name: "" };
}

export const EpisodeProcess = {
  encode(message: EpisodeProcess, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeProcessId !== 0) {
      writer.uint32(8).int64(message.episodeProcessId);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodeProcess {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodeProcess();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeProcessId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodeProcess {
    return {
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.Number(object.episodeProcessId) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: EpisodeProcess): unknown {
    const obj: any = {};
    if (message.episodeProcessId !== undefined) {
      obj.episodeProcessId = Math.round(message.episodeProcessId);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodeProcess>, I>>(base?: I): EpisodeProcess {
    return EpisodeProcess.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodeProcess>, I>>(object: I): EpisodeProcess {
    const message = createBaseEpisodeProcess();
    message.episodeProcessId = object.episodeProcessId ?? 0;
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseEpisodeProcessStatus(): EpisodeProcessStatus {
  return { episodeProcessId: 0, name: "", completePageCount: 0 };
}

export const EpisodeProcessStatus = {
  encode(message: EpisodeProcessStatus, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeProcessId !== 0) {
      writer.uint32(8).int64(message.episodeProcessId);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.completePageCount !== 0) {
      writer.uint32(24).int32(message.completePageCount);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodeProcessStatus {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodeProcessStatus();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeProcessId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.completePageCount = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodeProcessStatus {
    return {
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.Number(object.episodeProcessId) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      completePageCount: isSet(object.completePageCount) ? globalThis.Number(object.completePageCount) : 0,
    };
  },

  toJSON(message: EpisodeProcessStatus): unknown {
    const obj: any = {};
    if (message.episodeProcessId !== undefined) {
      obj.episodeProcessId = Math.round(message.episodeProcessId);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.completePageCount !== undefined) {
      obj.completePageCount = Math.round(message.completePageCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodeProcessStatus>, I>>(base?: I): EpisodeProcessStatus {
    return EpisodeProcessStatus.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodeProcessStatus>, I>>(object: I): EpisodeProcessStatus {
    const message = createBaseEpisodeProcessStatus();
    message.episodeProcessId = object.episodeProcessId ?? 0;
    message.name = object.name ?? "";
    message.completePageCount = object.completePageCount ?? 0;
    return message;
  },
};

function createBaseEpisodeViewHistory(): EpisodeViewHistory {
  return { id: 0, nickname: "", updateTime: undefined };
}

export const EpisodeViewHistory = {
  encode(message: EpisodeViewHistory, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.nickname !== "") {
      writer.uint32(18).string(message.nickname);
    }
    if (message.updateTime !== undefined) {
      Timestamp.encode(toTimestamp(message.updateTime), writer.uint32(26).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodeViewHistory {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodeViewHistory();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.nickname = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.updateTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodeViewHistory {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      nickname: isSet(object.nickname) ? globalThis.String(object.nickname) : "",
      updateTime: isSet(object.updateTime) ? fromJsonTimestamp(object.updateTime) : undefined,
    };
  },

  toJSON(message: EpisodeViewHistory): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.nickname !== undefined) {
      obj.nickname = message.nickname;
    }
    if (message.updateTime !== undefined) {
      obj.updateTime = message.updateTime.toISOString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodeViewHistory>, I>>(base?: I): EpisodeViewHistory {
    return EpisodeViewHistory.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodeViewHistory>, I>>(object: I): EpisodeViewHistory {
    const message = createBaseEpisodeViewHistory();
    message.id = object.id ?? 0;
    message.nickname = object.nickname ?? "";
    message.updateTime = object.updateTime ?? undefined;
    return message;
  },
};

function createBaseEpisodePageProcess(): EpisodePageProcess {
  return { id: 0, status: 0, name: "" };
}

export const EpisodePageProcess = {
  encode(message: EpisodePageProcess, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    if (message.name !== "") {
      writer.uint32(26).string(message.name);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodePageProcess {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodePageProcess();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.status = reader.int32() as any;
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.name = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodePageProcess {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: EpisodePageProcess): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageProcess>, I>>(base?: I): EpisodePageProcess {
    return EpisodePageProcess.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageProcess>, I>>(object: I): EpisodePageProcess {
    const message = createBaseEpisodePageProcess();
    message.id = object.id ?? 0;
    message.status = object.status ?? 0;
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseEpisodePageProcessDetail(): EpisodePageProcessDetail {
  return {
    id: 0,
    status: 0,
    episodeProcessId: 0,
    name: "",
    pageProcessOutputDetails: [],
    isView: undefined,
    rating: 0,
  };
}

export const EpisodePageProcessDetail = {
  encode(message: EpisodePageProcessDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    if (message.episodeProcessId !== 0) {
      writer.uint32(24).int64(message.episodeProcessId);
    }
    if (message.name !== "") {
      writer.uint32(34).string(message.name);
    }
    for (const v of message.pageProcessOutputDetails) {
      PageProcessOutputDetail.encode(v!, writer.uint32(42).fork()).ldelim();
    }
    if (message.isView !== undefined) {
      writer.uint32(48).bool(message.isView);
    }
    if (message.rating !== 0) {
      writer.uint32(56).int32(message.rating);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodePageProcessDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodePageProcessDetail();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.status = reader.int32() as any;
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.episodeProcessId = longToNumber(reader.int64() as Long);
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.name = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.pageProcessOutputDetails.push(PageProcessOutputDetail.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }

          message.isView = reader.bool();
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }

          message.rating = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodePageProcessDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.Number(object.episodeProcessId) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      pageProcessOutputDetails: globalThis.Array.isArray(object?.pageProcessOutputDetails)
        ? object.pageProcessOutputDetails.map((e: any) => PageProcessOutputDetail.fromJSON(e))
        : [],
      isView: isSet(object.isView) ? globalThis.Boolean(object.isView) : undefined,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : 0,
    };
  },

  toJSON(message: EpisodePageProcessDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    if (message.episodeProcessId !== undefined) {
      obj.episodeProcessId = Math.round(message.episodeProcessId);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.pageProcessOutputDetails?.length) {
      obj.pageProcessOutputDetails = message.pageProcessOutputDetails.map((e) => PageProcessOutputDetail.toJSON(e));
    }
    if (message.isView !== undefined) {
      obj.isView = message.isView;
    }
    if (message.rating !== undefined) {
      obj.rating = Math.round(message.rating);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageProcessDetail>, I>>(base?: I): EpisodePageProcessDetail {
    return EpisodePageProcessDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageProcessDetail>, I>>(object: I): EpisodePageProcessDetail {
    const message = createBaseEpisodePageProcessDetail();
    message.id = object.id ?? 0;
    message.status = object.status ?? 0;
    message.episodeProcessId = object.episodeProcessId ?? 0;
    message.name = object.name ?? "";
    message.pageProcessOutputDetails =
      object.pageProcessOutputDetails?.map((e) => PageProcessOutputDetail.fromPartial(e)) || [];
    message.isView = object.isView ?? undefined;
    message.rating = object.rating ?? 0;
    return message;
  },
};

function createBaseEpisodePage(): EpisodePage {
  return { id: 0, rating: 0, status: 0, cutCount: undefined };
}

export const EpisodePage = {
  encode(message: EpisodePage, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.rating !== 0) {
      writer.uint32(16).int64(message.rating);
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    if (message.cutCount !== undefined) {
      writer.uint32(32).int32(message.cutCount);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodePage {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodePage();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.rating = longToNumber(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.status = reader.int32() as any;
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.cutCount = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodePage {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : undefined,
    };
  },

  toJSON(message: EpisodePage): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.rating !== undefined) {
      obj.rating = Math.round(message.rating);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    if (message.cutCount !== undefined) {
      obj.cutCount = Math.round(message.cutCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePage>, I>>(base?: I): EpisodePage {
    return EpisodePage.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePage>, I>>(object: I): EpisodePage {
    const message = createBaseEpisodePage();
    message.id = object.id ?? 0;
    message.rating = object.rating ?? 0;
    message.status = object.status ?? 0;
    message.cutCount = object.cutCount ?? undefined;
    return message;
  },
};

function createBaseEpisodePageDetail(): EpisodePageDetail {
  return {
    id: 0,
    rating: 0,
    status: 0,
    cutCount: undefined,
    pendingEpisodeProcessCount: 0,
    completeEpisodeProcessCount: 0,
    episodePageProcessDetails: [],
    isView: undefined,
  };
}

export const EpisodePageDetail = {
  encode(message: EpisodePageDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.rating !== 0) {
      writer.uint32(16).int64(message.rating);
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    if (message.cutCount !== undefined) {
      writer.uint32(32).int32(message.cutCount);
    }
    if (message.pendingEpisodeProcessCount !== 0) {
      writer.uint32(40).int32(message.pendingEpisodeProcessCount);
    }
    if (message.completeEpisodeProcessCount !== 0) {
      writer.uint32(48).int32(message.completeEpisodeProcessCount);
    }
    for (const v of message.episodePageProcessDetails) {
      EpisodePageProcessDetail.encode(v!, writer.uint32(58).fork()).ldelim();
    }
    if (message.isView !== undefined) {
      writer.uint32(64).bool(message.isView);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodePageDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodePageDetail();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.rating = longToNumber(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.status = reader.int32() as any;
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.cutCount = reader.int32();
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }

          message.pendingEpisodeProcessCount = reader.int32();
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }

          message.completeEpisodeProcessCount = reader.int32();
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }

          message.episodePageProcessDetails.push(EpisodePageProcessDetail.decode(reader, reader.uint32()));
          continue;
        case 8:
          if (tag !== 64) {
            break;
          }

          message.isView = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodePageDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : undefined,
      pendingEpisodeProcessCount: isSet(object.pendingEpisodeProcessCount)
        ? globalThis.Number(object.pendingEpisodeProcessCount)
        : 0,
      completeEpisodeProcessCount: isSet(object.completeEpisodeProcessCount)
        ? globalThis.Number(object.completeEpisodeProcessCount)
        : 0,
      episodePageProcessDetails: globalThis.Array.isArray(object?.episodePageProcessDetails)
        ? object.episodePageProcessDetails.map((e: any) => EpisodePageProcessDetail.fromJSON(e))
        : [],
      isView: isSet(object.isView) ? globalThis.Boolean(object.isView) : undefined,
    };
  },

  toJSON(message: EpisodePageDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.rating !== undefined) {
      obj.rating = Math.round(message.rating);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    if (message.cutCount !== undefined) {
      obj.cutCount = Math.round(message.cutCount);
    }
    if (message.pendingEpisodeProcessCount !== undefined) {
      obj.pendingEpisodeProcessCount = Math.round(message.pendingEpisodeProcessCount);
    }
    if (message.completeEpisodeProcessCount !== undefined) {
      obj.completeEpisodeProcessCount = Math.round(message.completeEpisodeProcessCount);
    }
    if (message.episodePageProcessDetails?.length) {
      obj.episodePageProcessDetails = message.episodePageProcessDetails.map((e) => EpisodePageProcessDetail.toJSON(e));
    }
    if (message.isView !== undefined) {
      obj.isView = message.isView;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageDetail>, I>>(base?: I): EpisodePageDetail {
    return EpisodePageDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageDetail>, I>>(object: I): EpisodePageDetail {
    const message = createBaseEpisodePageDetail();
    message.id = object.id ?? 0;
    message.rating = object.rating ?? 0;
    message.status = object.status ?? 0;
    message.cutCount = object.cutCount ?? undefined;
    message.pendingEpisodeProcessCount = object.pendingEpisodeProcessCount ?? 0;
    message.completeEpisodeProcessCount = object.completeEpisodeProcessCount ?? 0;
    message.episodePageProcessDetails =
      object.episodePageProcessDetails?.map((e) => EpisodePageProcessDetail.fromPartial(e)) || [];
    message.isView = object.isView ?? undefined;
    return message;
  },
};

function createBasePageProcessOutput(): PageProcessOutput {
  return { id: 0, version: 0, image: "", filename: "" };
}

export const PageProcessOutput = {
  encode(message: PageProcessOutput, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.version !== 0) {
      writer.uint32(16).int32(message.version);
    }
    if (message.image !== "") {
      writer.uint32(26).string(message.image);
    }
    if (message.filename !== "") {
      writer.uint32(34).string(message.filename);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PageProcessOutput {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePageProcessOutput();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.version = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.image = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.filename = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PageProcessOutput {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
      image: isSet(object.image) ? globalThis.String(object.image) : "",
      filename: isSet(object.filename) ? globalThis.String(object.filename) : "",
    };
  },

  toJSON(message: PageProcessOutput): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.version !== undefined) {
      obj.version = Math.round(message.version);
    }
    if (message.image !== undefined) {
      obj.image = message.image;
    }
    if (message.filename !== undefined) {
      obj.filename = message.filename;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PageProcessOutput>, I>>(base?: I): PageProcessOutput {
    return PageProcessOutput.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PageProcessOutput>, I>>(object: I): PageProcessOutput {
    const message = createBasePageProcessOutput();
    message.id = object.id ?? 0;
    message.version = object.version ?? 0;
    message.image = object.image ?? "";
    message.filename = object.filename ?? "";
    return message;
  },
};

function createBasePageProcessOutputDetail(): PageProcessOutputDetail {
  return {
    id: 0,
    version: 0,
    image: "",
    filename: "",
    myReaction: undefined,
    outputReactionStatistics: [],
    isView: undefined,
    latestVersion: false,
  };
}

export const PageProcessOutputDetail = {
  encode(message: PageProcessOutputDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.version !== 0) {
      writer.uint32(16).int32(message.version);
    }
    if (message.image !== "") {
      writer.uint32(26).string(message.image);
    }
    if (message.filename !== "") {
      writer.uint32(34).string(message.filename);
    }
    if (message.myReaction !== undefined) {
      OutputReaction.encode(message.myReaction, writer.uint32(42).fork()).ldelim();
    }
    for (const v of message.outputReactionStatistics) {
      OutputReactionStatistic.encode(v!, writer.uint32(50).fork()).ldelim();
    }
    if (message.isView !== undefined) {
      writer.uint32(56).bool(message.isView);
    }
    if (message.latestVersion === true) {
      writer.uint32(64).bool(message.latestVersion);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PageProcessOutputDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePageProcessOutputDetail();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.version = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.image = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.filename = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.myReaction = OutputReaction.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.outputReactionStatistics.push(OutputReactionStatistic.decode(reader, reader.uint32()));
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }

          message.isView = reader.bool();
          continue;
        case 8:
          if (tag !== 64) {
            break;
          }

          message.latestVersion = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PageProcessOutputDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
      image: isSet(object.image) ? globalThis.String(object.image) : "",
      filename: isSet(object.filename) ? globalThis.String(object.filename) : "",
      myReaction: isSet(object.myReaction) ? OutputReaction.fromJSON(object.myReaction) : undefined,
      outputReactionStatistics: globalThis.Array.isArray(object?.outputReactionStatistics)
        ? object.outputReactionStatistics.map((e: any) => OutputReactionStatistic.fromJSON(e))
        : [],
      isView: isSet(object.isView) ? globalThis.Boolean(object.isView) : undefined,
      latestVersion: isSet(object.latestVersion) ? globalThis.Boolean(object.latestVersion) : false,
    };
  },

  toJSON(message: PageProcessOutputDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.version !== undefined) {
      obj.version = Math.round(message.version);
    }
    if (message.image !== undefined) {
      obj.image = message.image;
    }
    if (message.filename !== undefined) {
      obj.filename = message.filename;
    }
    if (message.myReaction !== undefined) {
      obj.myReaction = OutputReaction.toJSON(message.myReaction);
    }
    if (message.outputReactionStatistics?.length) {
      obj.outputReactionStatistics = message.outputReactionStatistics.map((e) => OutputReactionStatistic.toJSON(e));
    }
    if (message.isView !== undefined) {
      obj.isView = message.isView;
    }
    if (message.latestVersion !== undefined) {
      obj.latestVersion = message.latestVersion;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PageProcessOutputDetail>, I>>(base?: I): PageProcessOutputDetail {
    return PageProcessOutputDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PageProcessOutputDetail>, I>>(object: I): PageProcessOutputDetail {
    const message = createBasePageProcessOutputDetail();
    message.id = object.id ?? 0;
    message.version = object.version ?? 0;
    message.image = object.image ?? "";
    message.filename = object.filename ?? "";
    message.myReaction = (object.myReaction !== undefined && object.myReaction !== null)
      ? OutputReaction.fromPartial(object.myReaction)
      : undefined;
    message.outputReactionStatistics =
      object.outputReactionStatistics?.map((e) => OutputReactionStatistic.fromPartial(e)) || [];
    message.isView = object.isView ?? undefined;
    message.latestVersion = object.latestVersion ?? false;
    return message;
  },
};

function createBaseOutputReaction(): OutputReaction {
  return { id: 0, reactionType: 0 };
}

export const OutputReaction = {
  encode(message: OutputReaction, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.reactionType !== 0) {
      writer.uint32(16).int32(message.reactionType);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): OutputReaction {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseOutputReaction();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.reactionType = reader.int32() as any;
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): OutputReaction {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      reactionType: isSet(object.reactionType) ? reactionTypeFromJSON(object.reactionType) : 0,
    };
  },

  toJSON(message: OutputReaction): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.reactionType !== undefined) {
      obj.reactionType = reactionTypeToJSON(message.reactionType);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<OutputReaction>, I>>(base?: I): OutputReaction {
    return OutputReaction.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<OutputReaction>, I>>(object: I): OutputReaction {
    const message = createBaseOutputReaction();
    message.id = object.id ?? 0;
    message.reactionType = object.reactionType ?? 0;
    return message;
  },
};

function createBaseOutputReactionStatistic(): OutputReactionStatistic {
  return { reactionType: 0, reactionCount: 0 };
}

export const OutputReactionStatistic = {
  encode(message: OutputReactionStatistic, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.reactionType !== 0) {
      writer.uint32(8).int32(message.reactionType);
    }
    if (message.reactionCount !== 0) {
      writer.uint32(16).int32(message.reactionCount);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): OutputReactionStatistic {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseOutputReactionStatistic();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.reactionType = reader.int32() as any;
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.reactionCount = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): OutputReactionStatistic {
    return {
      reactionType: isSet(object.reactionType) ? reactionTypeFromJSON(object.reactionType) : 0,
      reactionCount: isSet(object.reactionCount) ? globalThis.Number(object.reactionCount) : 0,
    };
  },

  toJSON(message: OutputReactionStatistic): unknown {
    const obj: any = {};
    if (message.reactionType !== undefined) {
      obj.reactionType = reactionTypeToJSON(message.reactionType);
    }
    if (message.reactionCount !== undefined) {
      obj.reactionCount = Math.round(message.reactionCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<OutputReactionStatistic>, I>>(base?: I): OutputReactionStatistic {
    return OutputReactionStatistic.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<OutputReactionStatistic>, I>>(object: I): OutputReactionStatistic {
    const message = createBaseOutputReactionStatistic();
    message.reactionType = object.reactionType ?? 0;
    message.reactionCount = object.reactionCount ?? 0;
    return message;
  },
};

function createBasePublishLink(): PublishLink {
  return { id: 0, expireTime: "", password: "" };
}

export const PublishLink = {
  encode(message: PublishLink, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.expireTime !== "") {
      writer.uint32(18).string(message.expireTime);
    }
    if (message.password !== "") {
      writer.uint32(26).string(message.password);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PublishLink {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePublishLink();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.expireTime = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.password = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PublishLink {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      expireTime: isSet(object.expireTime) ? globalThis.String(object.expireTime) : "",
      password: isSet(object.password) ? globalThis.String(object.password) : "",
    };
  },

  toJSON(message: PublishLink): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.expireTime !== undefined) {
      obj.expireTime = message.expireTime;
    }
    if (message.password !== undefined) {
      obj.password = message.password;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PublishLink>, I>>(base?: I): PublishLink {
    return PublishLink.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PublishLink>, I>>(object: I): PublishLink {
    const message = createBasePublishLink();
    message.id = object.id ?? 0;
    message.expireTime = object.expireTime ?? "";
    message.password = object.password ?? "";
    return message;
  },
};

function createBaseFeedback(): Feedback {
  return {
    id: 0,
    creator: undefined,
    status: 0,
    message: "",
    createTime: undefined,
    feedbackArea: undefined,
    feedbackTarget: undefined,
    feedbackDrawing: undefined,
    solver: undefined,
  };
}

export const Feedback = {
  encode(message: Feedback, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.creator !== undefined) {
      User.encode(message.creator, writer.uint32(18).fork()).ldelim();
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    if (message.message !== "") {
      writer.uint32(34).string(message.message);
    }
    if (message.createTime !== undefined) {
      Timestamp.encode(toTimestamp(message.createTime), writer.uint32(42).fork()).ldelim();
    }
    if (message.feedbackArea !== undefined) {
      FeedbackArea.encode(message.feedbackArea, writer.uint32(50).fork()).ldelim();
    }
    if (message.feedbackTarget !== undefined) {
      FeedbackTargetDetail.encode(message.feedbackTarget, writer.uint32(58).fork()).ldelim();
    }
    if (message.feedbackDrawing !== undefined) {
      FeedbackDrawing.encode(message.feedbackDrawing, writer.uint32(66).fork()).ldelim();
    }
    if (message.solver !== undefined) {
      User.encode(message.solver, writer.uint32(74).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): Feedback {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseFeedback();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.creator = User.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.status = reader.int32() as any;
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.message = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.createTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.feedbackArea = FeedbackArea.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }

          message.feedbackTarget = FeedbackTargetDetail.decode(reader, reader.uint32());
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }

          message.feedbackDrawing = FeedbackDrawing.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 74) {
            break;
          }

          message.solver = User.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): Feedback {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      creator: isSet(object.creator) ? User.fromJSON(object.creator) : undefined,
      status: isSet(object.status) ? feedbackStatusFromJSON(object.status) : 0,
      message: isSet(object.message) ? globalThis.String(object.message) : "",
      createTime: isSet(object.createTime) ? fromJsonTimestamp(object.createTime) : undefined,
      feedbackArea: isSet(object.feedbackArea) ? FeedbackArea.fromJSON(object.feedbackArea) : undefined,
      feedbackTarget: isSet(object.feedbackTarget) ? FeedbackTargetDetail.fromJSON(object.feedbackTarget) : undefined,
      feedbackDrawing: isSet(object.feedbackDrawing) ? FeedbackDrawing.fromJSON(object.feedbackDrawing) : undefined,
      solver: isSet(object.solver) ? User.fromJSON(object.solver) : undefined,
    };
  },

  toJSON(message: Feedback): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.creator !== undefined) {
      obj.creator = User.toJSON(message.creator);
    }
    if (message.status !== undefined) {
      obj.status = feedbackStatusToJSON(message.status);
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    if (message.createTime !== undefined) {
      obj.createTime = message.createTime.toISOString();
    }
    if (message.feedbackArea !== undefined) {
      obj.feedbackArea = FeedbackArea.toJSON(message.feedbackArea);
    }
    if (message.feedbackTarget !== undefined) {
      obj.feedbackTarget = FeedbackTargetDetail.toJSON(message.feedbackTarget);
    }
    if (message.feedbackDrawing !== undefined) {
      obj.feedbackDrawing = FeedbackDrawing.toJSON(message.feedbackDrawing);
    }
    if (message.solver !== undefined) {
      obj.solver = User.toJSON(message.solver);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<Feedback>, I>>(base?: I): Feedback {
    return Feedback.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<Feedback>, I>>(object: I): Feedback {
    const message = createBaseFeedback();
    message.id = object.id ?? 0;
    message.creator = (object.creator !== undefined && object.creator !== null)
      ? User.fromPartial(object.creator)
      : undefined;
    message.status = object.status ?? 0;
    message.message = object.message ?? "";
    message.createTime = object.createTime ?? undefined;
    message.feedbackArea = (object.feedbackArea !== undefined && object.feedbackArea !== null)
      ? FeedbackArea.fromPartial(object.feedbackArea)
      : undefined;
    message.feedbackTarget = (object.feedbackTarget !== undefined && object.feedbackTarget !== null)
      ? FeedbackTargetDetail.fromPartial(object.feedbackTarget)
      : undefined;
    message.feedbackDrawing = (object.feedbackDrawing !== undefined && object.feedbackDrawing !== null)
      ? FeedbackDrawing.fromPartial(object.feedbackDrawing)
      : undefined;
    message.solver = (object.solver !== undefined && object.solver !== null)
      ? User.fromPartial(object.solver)
      : undefined;
    return message;
  },
};

function createBaseFeedbackArea(): FeedbackArea {
  return { shape: 0, coords: "", areaImage: "" };
}

export const FeedbackArea = {
  encode(message: FeedbackArea, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.shape !== 0) {
      writer.uint32(8).int32(message.shape);
    }
    if (message.coords !== "") {
      writer.uint32(18).string(message.coords);
    }
    if (message.areaImage !== "") {
      writer.uint32(26).string(message.areaImage);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): FeedbackArea {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseFeedbackArea();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.shape = reader.int32() as any;
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.coords = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.areaImage = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): FeedbackArea {
    return {
      shape: isSet(object.shape) ? feedbackAreaShapeFromJSON(object.shape) : 0,
      coords: isSet(object.coords) ? globalThis.String(object.coords) : "",
      areaImage: isSet(object.areaImage) ? globalThis.String(object.areaImage) : "",
    };
  },

  toJSON(message: FeedbackArea): unknown {
    const obj: any = {};
    if (message.shape !== undefined) {
      obj.shape = feedbackAreaShapeToJSON(message.shape);
    }
    if (message.coords !== undefined) {
      obj.coords = message.coords;
    }
    if (message.areaImage !== undefined) {
      obj.areaImage = message.areaImage;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<FeedbackArea>, I>>(base?: I): FeedbackArea {
    return FeedbackArea.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<FeedbackArea>, I>>(object: I): FeedbackArea {
    const message = createBaseFeedbackArea();
    message.shape = object.shape ?? 0;
    message.coords = object.coords ?? "";
    message.areaImage = object.areaImage ?? "";
    return message;
  },
};

function createBaseFeedbackDrawing(): FeedbackDrawing {
  return { type: 0, drawingImage: "", drawingFile: "" };
}

export const FeedbackDrawing = {
  encode(message: FeedbackDrawing, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.type !== 0) {
      writer.uint32(8).int32(message.type);
    }
    if (message.drawingImage !== "") {
      writer.uint32(18).string(message.drawingImage);
    }
    if (message.drawingFile !== "") {
      writer.uint32(26).string(message.drawingFile);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): FeedbackDrawing {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseFeedbackDrawing();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.type = reader.int32() as any;
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.drawingImage = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.drawingFile = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): FeedbackDrawing {
    return {
      type: isSet(object.type) ? feedbackDrawingTypeFromJSON(object.type) : 0,
      drawingImage: isSet(object.drawingImage) ? globalThis.String(object.drawingImage) : "",
      drawingFile: isSet(object.drawingFile) ? globalThis.String(object.drawingFile) : "",
    };
  },

  toJSON(message: FeedbackDrawing): unknown {
    const obj: any = {};
    if (message.type !== undefined) {
      obj.type = feedbackDrawingTypeToJSON(message.type);
    }
    if (message.drawingImage !== undefined) {
      obj.drawingImage = message.drawingImage;
    }
    if (message.drawingFile !== undefined) {
      obj.drawingFile = message.drawingFile;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<FeedbackDrawing>, I>>(base?: I): FeedbackDrawing {
    return FeedbackDrawing.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<FeedbackDrawing>, I>>(object: I): FeedbackDrawing {
    const message = createBaseFeedbackDrawing();
    message.type = object.type ?? 0;
    message.drawingImage = object.drawingImage ?? "";
    message.drawingFile = object.drawingFile ?? "";
    return message;
  },
};

function createBaseFeedbackTarget(): FeedbackTarget {
  return { targetTable: 0, targetId: 0 };
}

export const FeedbackTarget = {
  encode(message: FeedbackTarget, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.targetTable !== 0) {
      writer.uint32(8).int32(message.targetTable);
    }
    if (message.targetId !== 0) {
      writer.uint32(16).int64(message.targetId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): FeedbackTarget {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseFeedbackTarget();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.targetTable = reader.int32() as any;
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.targetId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): FeedbackTarget {
    return {
      targetTable: isSet(object.targetTable) ? feedbackTargetTableFromJSON(object.targetTable) : 0,
      targetId: isSet(object.targetId) ? globalThis.Number(object.targetId) : 0,
    };
  },

  toJSON(message: FeedbackTarget): unknown {
    const obj: any = {};
    if (message.targetTable !== undefined) {
      obj.targetTable = feedbackTargetTableToJSON(message.targetTable);
    }
    if (message.targetId !== undefined) {
      obj.targetId = Math.round(message.targetId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<FeedbackTarget>, I>>(base?: I): FeedbackTarget {
    return FeedbackTarget.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<FeedbackTarget>, I>>(object: I): FeedbackTarget {
    const message = createBaseFeedbackTarget();
    message.targetTable = object.targetTable ?? 0;
    message.targetId = object.targetId ?? 0;
    return message;
  },
};

function createBaseFeedbackTargetDetail(): FeedbackTargetDetail {
  return {
    targetTable: 0,
    targetId: 0,
    project: undefined,
    episode: undefined,
    episodePage: undefined,
    episodeProcess: undefined,
    pageProcessOutput: undefined,
  };
}

export const FeedbackTargetDetail = {
  encode(message: FeedbackTargetDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.targetTable !== 0) {
      writer.uint32(8).int32(message.targetTable);
    }
    if (message.targetId !== 0) {
      writer.uint32(16).int64(message.targetId);
    }
    if (message.project !== undefined) {
      Project.encode(message.project, writer.uint32(26).fork()).ldelim();
    }
    if (message.episode !== undefined) {
      Episode.encode(message.episode, writer.uint32(34).fork()).ldelim();
    }
    if (message.episodePage !== undefined) {
      EpisodePage.encode(message.episodePage, writer.uint32(42).fork()).ldelim();
    }
    if (message.episodeProcess !== undefined) {
      EpisodeProcess.encode(message.episodeProcess, writer.uint32(50).fork()).ldelim();
    }
    if (message.pageProcessOutput !== undefined) {
      PageProcessOutput.encode(message.pageProcessOutput, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): FeedbackTargetDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseFeedbackTargetDetail();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.targetTable = reader.int32() as any;
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.targetId = longToNumber(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.project = Project.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.episode = Episode.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.episodePage = EpisodePage.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.episodeProcess = EpisodeProcess.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }

          message.pageProcessOutput = PageProcessOutput.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): FeedbackTargetDetail {
    return {
      targetTable: isSet(object.targetTable) ? feedbackTargetTableFromJSON(object.targetTable) : 0,
      targetId: isSet(object.targetId) ? globalThis.Number(object.targetId) : 0,
      project: isSet(object.project) ? Project.fromJSON(object.project) : undefined,
      episode: isSet(object.episode) ? Episode.fromJSON(object.episode) : undefined,
      episodePage: isSet(object.episodePage) ? EpisodePage.fromJSON(object.episodePage) : undefined,
      episodeProcess: isSet(object.episodeProcess) ? EpisodeProcess.fromJSON(object.episodeProcess) : undefined,
      pageProcessOutput: isSet(object.pageProcessOutput)
        ? PageProcessOutput.fromJSON(object.pageProcessOutput)
        : undefined,
    };
  },

  toJSON(message: FeedbackTargetDetail): unknown {
    const obj: any = {};
    if (message.targetTable !== undefined) {
      obj.targetTable = feedbackTargetTableToJSON(message.targetTable);
    }
    if (message.targetId !== undefined) {
      obj.targetId = Math.round(message.targetId);
    }
    if (message.project !== undefined) {
      obj.project = Project.toJSON(message.project);
    }
    if (message.episode !== undefined) {
      obj.episode = Episode.toJSON(message.episode);
    }
    if (message.episodePage !== undefined) {
      obj.episodePage = EpisodePage.toJSON(message.episodePage);
    }
    if (message.episodeProcess !== undefined) {
      obj.episodeProcess = EpisodeProcess.toJSON(message.episodeProcess);
    }
    if (message.pageProcessOutput !== undefined) {
      obj.pageProcessOutput = PageProcessOutput.toJSON(message.pageProcessOutput);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<FeedbackTargetDetail>, I>>(base?: I): FeedbackTargetDetail {
    return FeedbackTargetDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<FeedbackTargetDetail>, I>>(object: I): FeedbackTargetDetail {
    const message = createBaseFeedbackTargetDetail();
    message.targetTable = object.targetTable ?? 0;
    message.targetId = object.targetId ?? 0;
    message.project = (object.project !== undefined && object.project !== null)
      ? Project.fromPartial(object.project)
      : undefined;
    message.episode = (object.episode !== undefined && object.episode !== null)
      ? Episode.fromPartial(object.episode)
      : undefined;
    message.episodePage = (object.episodePage !== undefined && object.episodePage !== null)
      ? EpisodePage.fromPartial(object.episodePage)
      : undefined;
    message.episodeProcess = (object.episodeProcess !== undefined && object.episodeProcess !== null)
      ? EpisodeProcess.fromPartial(object.episodeProcess)
      : undefined;
    message.pageProcessOutput = (object.pageProcessOutput !== undefined && object.pageProcessOutput !== null)
      ? PageProcessOutput.fromPartial(object.pageProcessOutput)
      : undefined;
    return message;
  },
};

function createBasePost(): Post {
  return {
    id: 0,
    project: undefined,
    writer: undefined,
    postCategory: undefined,
    title: "",
    commentCount: 0,
    hasFile: false,
    createTime: undefined,
  };
}

export const Post = {
  encode(message: Post, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.project !== undefined) {
      Project.encode(message.project, writer.uint32(18).fork()).ldelim();
    }
    if (message.writer !== undefined) {
      User.encode(message.writer, writer.uint32(26).fork()).ldelim();
    }
    if (message.postCategory !== undefined) {
      PostCategory.encode(message.postCategory, writer.uint32(34).fork()).ldelim();
    }
    if (message.title !== "") {
      writer.uint32(42).string(message.title);
    }
    if (message.commentCount !== 0) {
      writer.uint32(48).int32(message.commentCount);
    }
    if (message.hasFile === true) {
      writer.uint32(56).bool(message.hasFile);
    }
    if (message.createTime !== undefined) {
      Timestamp.encode(toTimestamp(message.createTime), writer.uint32(66).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): Post {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePost();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.project = Project.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.writer = User.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.postCategory = PostCategory.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.title = reader.string();
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }

          message.commentCount = reader.int32();
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }

          message.hasFile = reader.bool();
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }

          message.createTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): Post {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      project: isSet(object.project) ? Project.fromJSON(object.project) : undefined,
      writer: isSet(object.writer) ? User.fromJSON(object.writer) : undefined,
      postCategory: isSet(object.postCategory) ? PostCategory.fromJSON(object.postCategory) : undefined,
      title: isSet(object.title) ? globalThis.String(object.title) : "",
      commentCount: isSet(object.commentCount) ? globalThis.Number(object.commentCount) : 0,
      hasFile: isSet(object.hasFile) ? globalThis.Boolean(object.hasFile) : false,
      createTime: isSet(object.createTime) ? fromJsonTimestamp(object.createTime) : undefined,
    };
  },

  toJSON(message: Post): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.project !== undefined) {
      obj.project = Project.toJSON(message.project);
    }
    if (message.writer !== undefined) {
      obj.writer = User.toJSON(message.writer);
    }
    if (message.postCategory !== undefined) {
      obj.postCategory = PostCategory.toJSON(message.postCategory);
    }
    if (message.title !== undefined) {
      obj.title = message.title;
    }
    if (message.commentCount !== undefined) {
      obj.commentCount = Math.round(message.commentCount);
    }
    if (message.hasFile !== undefined) {
      obj.hasFile = message.hasFile;
    }
    if (message.createTime !== undefined) {
      obj.createTime = message.createTime.toISOString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<Post>, I>>(base?: I): Post {
    return Post.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<Post>, I>>(object: I): Post {
    const message = createBasePost();
    message.id = object.id ?? 0;
    message.project = (object.project !== undefined && object.project !== null)
      ? Project.fromPartial(object.project)
      : undefined;
    message.writer = (object.writer !== undefined && object.writer !== null)
      ? User.fromPartial(object.writer)
      : undefined;
    message.postCategory = (object.postCategory !== undefined && object.postCategory !== null)
      ? PostCategory.fromPartial(object.postCategory)
      : undefined;
    message.title = object.title ?? "";
    message.commentCount = object.commentCount ?? 0;
    message.hasFile = object.hasFile ?? false;
    message.createTime = object.createTime ?? undefined;
    return message;
  },
};

function createBasePostDetail(): PostDetail {
  return {
    id: 0,
    project: undefined,
    writer: undefined,
    postCategory: undefined,
    title: "",
    contents: "",
    postFile: [],
    createTime: undefined,
  };
}

export const PostDetail = {
  encode(message: PostDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.project !== undefined) {
      Project.encode(message.project, writer.uint32(18).fork()).ldelim();
    }
    if (message.writer !== undefined) {
      User.encode(message.writer, writer.uint32(26).fork()).ldelim();
    }
    if (message.postCategory !== undefined) {
      PostCategory.encode(message.postCategory, writer.uint32(34).fork()).ldelim();
    }
    if (message.title !== "") {
      writer.uint32(42).string(message.title);
    }
    if (message.contents !== "") {
      writer.uint32(50).string(message.contents);
    }
    for (const v of message.postFile) {
      PostFile.encode(v!, writer.uint32(58).fork()).ldelim();
    }
    if (message.createTime !== undefined) {
      Timestamp.encode(toTimestamp(message.createTime), writer.uint32(66).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PostDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePostDetail();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.project = Project.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.writer = User.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.postCategory = PostCategory.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.title = reader.string();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.contents = reader.string();
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }

          message.postFile.push(PostFile.decode(reader, reader.uint32()));
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }

          message.createTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PostDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      project: isSet(object.project) ? Project.fromJSON(object.project) : undefined,
      writer: isSet(object.writer) ? User.fromJSON(object.writer) : undefined,
      postCategory: isSet(object.postCategory) ? PostCategory.fromJSON(object.postCategory) : undefined,
      title: isSet(object.title) ? globalThis.String(object.title) : "",
      contents: isSet(object.contents) ? globalThis.String(object.contents) : "",
      postFile: globalThis.Array.isArray(object?.postFile) ? object.postFile.map((e: any) => PostFile.fromJSON(e)) : [],
      createTime: isSet(object.createTime) ? fromJsonTimestamp(object.createTime) : undefined,
    };
  },

  toJSON(message: PostDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.project !== undefined) {
      obj.project = Project.toJSON(message.project);
    }
    if (message.writer !== undefined) {
      obj.writer = User.toJSON(message.writer);
    }
    if (message.postCategory !== undefined) {
      obj.postCategory = PostCategory.toJSON(message.postCategory);
    }
    if (message.title !== undefined) {
      obj.title = message.title;
    }
    if (message.contents !== undefined) {
      obj.contents = message.contents;
    }
    if (message.postFile?.length) {
      obj.postFile = message.postFile.map((e) => PostFile.toJSON(e));
    }
    if (message.createTime !== undefined) {
      obj.createTime = message.createTime.toISOString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PostDetail>, I>>(base?: I): PostDetail {
    return PostDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PostDetail>, I>>(object: I): PostDetail {
    const message = createBasePostDetail();
    message.id = object.id ?? 0;
    message.project = (object.project !== undefined && object.project !== null)
      ? Project.fromPartial(object.project)
      : undefined;
    message.writer = (object.writer !== undefined && object.writer !== null)
      ? User.fromPartial(object.writer)
      : undefined;
    message.postCategory = (object.postCategory !== undefined && object.postCategory !== null)
      ? PostCategory.fromPartial(object.postCategory)
      : undefined;
    message.title = object.title ?? "";
    message.contents = object.contents ?? "";
    message.postFile = object.postFile?.map((e) => PostFile.fromPartial(e)) || [];
    message.createTime = object.createTime ?? undefined;
    return message;
  },
};

function createBasePostCategory(): PostCategory {
  return { id: 0, name: "" };
}

export const PostCategory = {
  encode(message: PostCategory, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PostCategory {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePostCategory();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PostCategory {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: PostCategory): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PostCategory>, I>>(base?: I): PostCategory {
    return PostCategory.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PostCategory>, I>>(object: I): PostCategory {
    const message = createBasePostCategory();
    message.id = object.id ?? 0;
    message.name = object.name ?? "";
    return message;
  },
};

function createBasePostFile(): PostFile {
  return { id: 0, name: "", url: "" };
}

export const PostFile = {
  encode(message: PostFile, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.url !== "") {
      writer.uint32(26).string(message.url);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PostFile {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePostFile();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.url = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PostFile {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      url: isSet(object.url) ? globalThis.String(object.url) : "",
    };
  },

  toJSON(message: PostFile): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.url !== undefined) {
      obj.url = message.url;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PostFile>, I>>(base?: I): PostFile {
    return PostFile.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PostFile>, I>>(object: I): PostFile {
    const message = createBasePostFile();
    message.id = object.id ?? 0;
    message.name = object.name ?? "";
    message.url = object.url ?? "";
    return message;
  },
};

function createBasePostComment(): PostComment {
  return { id: 0, postId: 0, postCommentId: undefined, level: 0, message: "", createTime: undefined };
}

export const PostComment = {
  encode(message: PostComment, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.postId !== 0) {
      writer.uint32(16).int64(message.postId);
    }
    if (message.postCommentId !== undefined) {
      writer.uint32(24).int64(message.postCommentId);
    }
    if (message.level !== 0) {
      writer.uint32(32).int32(message.level);
    }
    if (message.message !== "") {
      writer.uint32(42).string(message.message);
    }
    if (message.createTime !== undefined) {
      Timestamp.encode(toTimestamp(message.createTime), writer.uint32(50).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PostComment {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePostComment();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.postId = longToNumber(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.postCommentId = longToNumber(reader.int64() as Long);
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.level = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.message = reader.string();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.createTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PostComment {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      postId: isSet(object.postId) ? globalThis.Number(object.postId) : 0,
      postCommentId: isSet(object.postCommentId) ? globalThis.Number(object.postCommentId) : undefined,
      level: isSet(object.level) ? globalThis.Number(object.level) : 0,
      message: isSet(object.message) ? globalThis.String(object.message) : "",
      createTime: isSet(object.createTime) ? fromJsonTimestamp(object.createTime) : undefined,
    };
  },

  toJSON(message: PostComment): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.postId !== undefined) {
      obj.postId = Math.round(message.postId);
    }
    if (message.postCommentId !== undefined) {
      obj.postCommentId = Math.round(message.postCommentId);
    }
    if (message.level !== undefined) {
      obj.level = Math.round(message.level);
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    if (message.createTime !== undefined) {
      obj.createTime = message.createTime.toISOString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PostComment>, I>>(base?: I): PostComment {
    return PostComment.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PostComment>, I>>(object: I): PostComment {
    const message = createBasePostComment();
    message.id = object.id ?? 0;
    message.postId = object.postId ?? 0;
    message.postCommentId = object.postCommentId ?? undefined;
    message.level = object.level ?? 0;
    message.message = object.message ?? "";
    message.createTime = object.createTime ?? undefined;
    return message;
  },
};

function createBaseParentPostComment(): ParentPostComment {
  return { parentPostComment: undefined, childPostComments: [] };
}

export const ParentPostComment = {
  encode(message: ParentPostComment, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.parentPostComment !== undefined) {
      PostComment.encode(message.parentPostComment, writer.uint32(10).fork()).ldelim();
    }
    for (const v of message.childPostComments) {
      PostComment.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ParentPostComment {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseParentPostComment();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.parentPostComment = PostComment.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.childPostComments.push(PostComment.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ParentPostComment {
    return {
      parentPostComment: isSet(object.parentPostComment) ? PostComment.fromJSON(object.parentPostComment) : undefined,
      childPostComments: globalThis.Array.isArray(object?.childPostComments)
        ? object.childPostComments.map((e: any) => PostComment.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ParentPostComment): unknown {
    const obj: any = {};
    if (message.parentPostComment !== undefined) {
      obj.parentPostComment = PostComment.toJSON(message.parentPostComment);
    }
    if (message.childPostComments?.length) {
      obj.childPostComments = message.childPostComments.map((e) => PostComment.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ParentPostComment>, I>>(base?: I): ParentPostComment {
    return ParentPostComment.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ParentPostComment>, I>>(object: I): ParentPostComment {
    const message = createBaseParentPostComment();
    message.parentPostComment = (object.parentPostComment !== undefined && object.parentPostComment !== null)
      ? PostComment.fromPartial(object.parentPostComment)
      : undefined;
    message.childPostComments = object.childPostComments?.map((e) => PostComment.fromPartial(e)) || [];
    return message;
  },
};

type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;

type DeepPartial<T> = T extends Builtin ? T
  : T extends globalThis.Array<infer U> ? globalThis.Array<DeepPartial<U>>
  : T extends ReadonlyArray<infer U> ? ReadonlyArray<DeepPartial<U>>
  : T extends {} ? { [K in keyof T]?: DeepPartial<T[K]> }
  : Partial<T>;

type KeysOfUnion<T> = T extends T ? keyof T : never;
type Exact<P, I extends P> = P extends Builtin ? P
  : P & { [K in keyof P]: Exact<P[K], I[K]> } & { [K in Exclude<keyof I, KeysOfUnion<P>>]: never };

function toTimestamp(date: Date): Timestamp {
  const seconds = Math.trunc(date.getTime() / 1_000);
  const nanos = (date.getTime() % 1_000) * 1_000_000;
  return { seconds, nanos };
}

function fromTimestamp(t: Timestamp): Date {
  let millis = (t.seconds || 0) * 1_000;
  millis += (t.nanos || 0) / 1_000_000;
  return new globalThis.Date(millis);
}

function fromJsonTimestamp(o: any): Date {
  if (o instanceof globalThis.Date) {
    return o;
  } else if (typeof o === "string") {
    return new globalThis.Date(o);
  } else {
    return fromTimestamp(Timestamp.fromJSON(o));
  }
}

function longToNumber(long: Long): number {
  if (long.gt(globalThis.Number.MAX_SAFE_INTEGER)) {
    throw new globalThis.Error("Value is larger than Number.MAX_SAFE_INTEGER");
  }
  return long.toNumber();
}

if (_m0.util.Long !== Long) {
  _m0.util.Long = Long as any;
  _m0.configure();
}

function isSet(value: any): boolean {
  return value !== null && value !== undefined;
}
