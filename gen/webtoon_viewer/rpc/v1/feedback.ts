/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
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
} from "./enum";
import { Episode, EpisodeProcess } from "./episode";
import { EpisodePage } from "./episode_page";
import { File } from "./file";
import { PageProcessOutput } from "./page_process_output";
import { Project } from "./project";
import { User } from "./user";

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
  areaImage?: File | undefined;
  areaImageString?: string | undefined;
}

/** Feedback 그림 정보 */
export interface FeedbackDrawing {
  type: FeedbackDrawingType;
  drawingImageFile?: File | undefined;
  drawingImageString?: string | undefined;
  drawingFile?: File | undefined;
  drawingFileString?: string | undefined;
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

export interface CreateFeedbackRequest {
  target: FeedbackTarget | undefined;
  message: string;
  feedbackArea: FeedbackArea | undefined;
  feedbackDrawing?: FeedbackDrawing | undefined;
}

export interface DeleteFeedbackRequest {
  /** 삭제할 Feedback ID (파라미터) */
  feedbackId: number;
}

export interface GetFeedbackRequest {
  /** 조회할 Feedback ID (파라미터) */
  feedbackId: number;
}

export interface UpdateFeedbackRequest {
  /** 수정할 Feedback ID (파라미터) */
  feedbackId: number;
  /** Feedback 용 Status */
  status: FeedbackStatus;
}

export interface ListEpisodePageProcessOutputFeedbacksRequest {
  /** Feedback이 포함된 에피소드 ID */
  episodeId: number;
  /** Feedback 조회를 시작 인덱스 (쿼리) */
  skip: number;
  /** Feedback 조회시 최대 조회 개수 (쿼리) */
  limit: number;
  /** 공정 ID, 없으면 전체 */
  episodeProcessId?:
    | number
    | undefined;
  /** Feedback 용 상태, 없으면 전체 */
  status?: FeedbackStatus | undefined;
}

export interface ListEpisodePageProcessOutputFeedbacksResponse {
  /** 전체 Feedback 개수 */
  totalCount: number;
  /** Feedback 배열 정보 */
  feedbacks: Feedback[];
}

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
  return { shape: 0, coords: "", areaImage: undefined, areaImageString: undefined };
}

export const FeedbackArea = {
  encode(message: FeedbackArea, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.shape !== 0) {
      writer.uint32(8).int32(message.shape);
    }
    if (message.coords !== "") {
      writer.uint32(18).string(message.coords);
    }
    if (message.areaImage !== undefined) {
      File.encode(message.areaImage, writer.uint32(26).fork()).ldelim();
    }
    if (message.areaImageString !== undefined) {
      writer.uint32(34).string(message.areaImageString);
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

          message.areaImage = File.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.areaImageString = reader.string();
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
      areaImage: isSet(object.areaImage) ? File.fromJSON(object.areaImage) : undefined,
      areaImageString: isSet(object.areaImageString) ? globalThis.String(object.areaImageString) : undefined,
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
      obj.areaImage = File.toJSON(message.areaImage);
    }
    if (message.areaImageString !== undefined) {
      obj.areaImageString = message.areaImageString;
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
    message.areaImage = (object.areaImage !== undefined && object.areaImage !== null)
      ? File.fromPartial(object.areaImage)
      : undefined;
    message.areaImageString = object.areaImageString ?? undefined;
    return message;
  },
};

function createBaseFeedbackDrawing(): FeedbackDrawing {
  return {
    type: 0,
    drawingImageFile: undefined,
    drawingImageString: undefined,
    drawingFile: undefined,
    drawingFileString: undefined,
  };
}

export const FeedbackDrawing = {
  encode(message: FeedbackDrawing, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.type !== 0) {
      writer.uint32(8).int32(message.type);
    }
    if (message.drawingImageFile !== undefined) {
      File.encode(message.drawingImageFile, writer.uint32(18).fork()).ldelim();
    }
    if (message.drawingImageString !== undefined) {
      writer.uint32(26).string(message.drawingImageString);
    }
    if (message.drawingFile !== undefined) {
      File.encode(message.drawingFile, writer.uint32(34).fork()).ldelim();
    }
    if (message.drawingFileString !== undefined) {
      writer.uint32(42).string(message.drawingFileString);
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

          message.drawingImageFile = File.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.drawingImageString = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.drawingFile = File.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.drawingFileString = reader.string();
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
      drawingImageFile: isSet(object.drawingImageFile) ? File.fromJSON(object.drawingImageFile) : undefined,
      drawingImageString: isSet(object.drawingImageString) ? globalThis.String(object.drawingImageString) : undefined,
      drawingFile: isSet(object.drawingFile) ? File.fromJSON(object.drawingFile) : undefined,
      drawingFileString: isSet(object.drawingFileString) ? globalThis.String(object.drawingFileString) : undefined,
    };
  },

  toJSON(message: FeedbackDrawing): unknown {
    const obj: any = {};
    if (message.type !== undefined) {
      obj.type = feedbackDrawingTypeToJSON(message.type);
    }
    if (message.drawingImageFile !== undefined) {
      obj.drawingImageFile = File.toJSON(message.drawingImageFile);
    }
    if (message.drawingImageString !== undefined) {
      obj.drawingImageString = message.drawingImageString;
    }
    if (message.drawingFile !== undefined) {
      obj.drawingFile = File.toJSON(message.drawingFile);
    }
    if (message.drawingFileString !== undefined) {
      obj.drawingFileString = message.drawingFileString;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<FeedbackDrawing>, I>>(base?: I): FeedbackDrawing {
    return FeedbackDrawing.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<FeedbackDrawing>, I>>(object: I): FeedbackDrawing {
    const message = createBaseFeedbackDrawing();
    message.type = object.type ?? 0;
    message.drawingImageFile = (object.drawingImageFile !== undefined && object.drawingImageFile !== null)
      ? File.fromPartial(object.drawingImageFile)
      : undefined;
    message.drawingImageString = object.drawingImageString ?? undefined;
    message.drawingFile = (object.drawingFile !== undefined && object.drawingFile !== null)
      ? File.fromPartial(object.drawingFile)
      : undefined;
    message.drawingFileString = object.drawingFileString ?? undefined;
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

function createBaseCreateFeedbackRequest(): CreateFeedbackRequest {
  return { target: undefined, message: "", feedbackArea: undefined, feedbackDrawing: undefined };
}

export const CreateFeedbackRequest = {
  encode(message: CreateFeedbackRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.target !== undefined) {
      FeedbackTarget.encode(message.target, writer.uint32(10).fork()).ldelim();
    }
    if (message.message !== "") {
      writer.uint32(18).string(message.message);
    }
    if (message.feedbackArea !== undefined) {
      FeedbackArea.encode(message.feedbackArea, writer.uint32(26).fork()).ldelim();
    }
    if (message.feedbackDrawing !== undefined) {
      FeedbackDrawing.encode(message.feedbackDrawing, writer.uint32(34).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateFeedbackRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateFeedbackRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.target = FeedbackTarget.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.message = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.feedbackArea = FeedbackArea.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.feedbackDrawing = FeedbackDrawing.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreateFeedbackRequest {
    return {
      target: isSet(object.target) ? FeedbackTarget.fromJSON(object.target) : undefined,
      message: isSet(object.message) ? globalThis.String(object.message) : "",
      feedbackArea: isSet(object.feedbackArea) ? FeedbackArea.fromJSON(object.feedbackArea) : undefined,
      feedbackDrawing: isSet(object.feedbackDrawing) ? FeedbackDrawing.fromJSON(object.feedbackDrawing) : undefined,
    };
  },

  toJSON(message: CreateFeedbackRequest): unknown {
    const obj: any = {};
    if (message.target !== undefined) {
      obj.target = FeedbackTarget.toJSON(message.target);
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    if (message.feedbackArea !== undefined) {
      obj.feedbackArea = FeedbackArea.toJSON(message.feedbackArea);
    }
    if (message.feedbackDrawing !== undefined) {
      obj.feedbackDrawing = FeedbackDrawing.toJSON(message.feedbackDrawing);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateFeedbackRequest>, I>>(base?: I): CreateFeedbackRequest {
    return CreateFeedbackRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateFeedbackRequest>, I>>(object: I): CreateFeedbackRequest {
    const message = createBaseCreateFeedbackRequest();
    message.target = (object.target !== undefined && object.target !== null)
      ? FeedbackTarget.fromPartial(object.target)
      : undefined;
    message.message = object.message ?? "";
    message.feedbackArea = (object.feedbackArea !== undefined && object.feedbackArea !== null)
      ? FeedbackArea.fromPartial(object.feedbackArea)
      : undefined;
    message.feedbackDrawing = (object.feedbackDrawing !== undefined && object.feedbackDrawing !== null)
      ? FeedbackDrawing.fromPartial(object.feedbackDrawing)
      : undefined;
    return message;
  },
};

function createBaseDeleteFeedbackRequest(): DeleteFeedbackRequest {
  return { feedbackId: 0 };
}

export const DeleteFeedbackRequest = {
  encode(message: DeleteFeedbackRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.feedbackId !== 0) {
      writer.uint32(8).int64(message.feedbackId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeleteFeedbackRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeleteFeedbackRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.feedbackId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeleteFeedbackRequest {
    return { feedbackId: isSet(object.feedbackId) ? globalThis.Number(object.feedbackId) : 0 };
  },

  toJSON(message: DeleteFeedbackRequest): unknown {
    const obj: any = {};
    if (message.feedbackId !== undefined) {
      obj.feedbackId = Math.round(message.feedbackId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteFeedbackRequest>, I>>(base?: I): DeleteFeedbackRequest {
    return DeleteFeedbackRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteFeedbackRequest>, I>>(object: I): DeleteFeedbackRequest {
    const message = createBaseDeleteFeedbackRequest();
    message.feedbackId = object.feedbackId ?? 0;
    return message;
  },
};

function createBaseGetFeedbackRequest(): GetFeedbackRequest {
  return { feedbackId: 0 };
}

export const GetFeedbackRequest = {
  encode(message: GetFeedbackRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.feedbackId !== 0) {
      writer.uint32(8).int64(message.feedbackId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetFeedbackRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetFeedbackRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.feedbackId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetFeedbackRequest {
    return { feedbackId: isSet(object.feedbackId) ? globalThis.Number(object.feedbackId) : 0 };
  },

  toJSON(message: GetFeedbackRequest): unknown {
    const obj: any = {};
    if (message.feedbackId !== undefined) {
      obj.feedbackId = Math.round(message.feedbackId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetFeedbackRequest>, I>>(base?: I): GetFeedbackRequest {
    return GetFeedbackRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetFeedbackRequest>, I>>(object: I): GetFeedbackRequest {
    const message = createBaseGetFeedbackRequest();
    message.feedbackId = object.feedbackId ?? 0;
    return message;
  },
};

function createBaseUpdateFeedbackRequest(): UpdateFeedbackRequest {
  return { feedbackId: 0, status: 0 };
}

export const UpdateFeedbackRequest = {
  encode(message: UpdateFeedbackRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.feedbackId !== 0) {
      writer.uint32(8).int64(message.feedbackId);
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateFeedbackRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateFeedbackRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.feedbackId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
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

  fromJSON(object: any): UpdateFeedbackRequest {
    return {
      feedbackId: isSet(object.feedbackId) ? globalThis.Number(object.feedbackId) : 0,
      status: isSet(object.status) ? feedbackStatusFromJSON(object.status) : 0,
    };
  },

  toJSON(message: UpdateFeedbackRequest): unknown {
    const obj: any = {};
    if (message.feedbackId !== undefined) {
      obj.feedbackId = Math.round(message.feedbackId);
    }
    if (message.status !== undefined) {
      obj.status = feedbackStatusToJSON(message.status);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateFeedbackRequest>, I>>(base?: I): UpdateFeedbackRequest {
    return UpdateFeedbackRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateFeedbackRequest>, I>>(object: I): UpdateFeedbackRequest {
    const message = createBaseUpdateFeedbackRequest();
    message.feedbackId = object.feedbackId ?? 0;
    message.status = object.status ?? 0;
    return message;
  },
};

function createBaseListEpisodePageProcessOutputFeedbacksRequest(): ListEpisodePageProcessOutputFeedbacksRequest {
  return { episodeId: 0, skip: 0, limit: 0, episodeProcessId: undefined, status: undefined };
}

export const ListEpisodePageProcessOutputFeedbacksRequest = {
  encode(message: ListEpisodePageProcessOutputFeedbacksRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
    }
    if (message.skip !== 0) {
      writer.uint32(16).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(24).int32(message.limit);
    }
    if (message.episodeProcessId !== undefined) {
      writer.uint32(32).int64(message.episodeProcessId);
    }
    if (message.status !== undefined) {
      writer.uint32(40).int32(message.status);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodePageProcessOutputFeedbacksRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodePageProcessOutputFeedbacksRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.skip = reader.int32();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.limit = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.episodeProcessId = longToNumber(reader.int64() as Long);
          continue;
        case 5:
          if (tag !== 40) {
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

  fromJSON(object: any): ListEpisodePageProcessOutputFeedbacksRequest {
    return {
      episodeId: isSet(object.episodeId) ? globalThis.Number(object.episodeId) : 0,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.Number(object.episodeProcessId) : undefined,
      status: isSet(object.status) ? feedbackStatusFromJSON(object.status) : undefined,
    };
  },

  toJSON(message: ListEpisodePageProcessOutputFeedbacksRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== undefined) {
      obj.episodeId = Math.round(message.episodeId);
    }
    if (message.skip !== undefined) {
      obj.skip = Math.round(message.skip);
    }
    if (message.limit !== undefined) {
      obj.limit = Math.round(message.limit);
    }
    if (message.episodeProcessId !== undefined) {
      obj.episodeProcessId = Math.round(message.episodeProcessId);
    }
    if (message.status !== undefined) {
      obj.status = feedbackStatusToJSON(message.status);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodePageProcessOutputFeedbacksRequest>, I>>(
    base?: I,
  ): ListEpisodePageProcessOutputFeedbacksRequest {
    return ListEpisodePageProcessOutputFeedbacksRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodePageProcessOutputFeedbacksRequest>, I>>(
    object: I,
  ): ListEpisodePageProcessOutputFeedbacksRequest {
    const message = createBaseListEpisodePageProcessOutputFeedbacksRequest();
    message.episodeId = object.episodeId ?? 0;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    message.episodeProcessId = object.episodeProcessId ?? undefined;
    message.status = object.status ?? undefined;
    return message;
  },
};

function createBaseListEpisodePageProcessOutputFeedbacksResponse(): ListEpisodePageProcessOutputFeedbacksResponse {
  return { totalCount: 0, feedbacks: [] };
}

export const ListEpisodePageProcessOutputFeedbacksResponse = {
  encode(message: ListEpisodePageProcessOutputFeedbacksResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.feedbacks) {
      Feedback.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodePageProcessOutputFeedbacksResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodePageProcessOutputFeedbacksResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.totalCount = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.feedbacks.push(Feedback.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListEpisodePageProcessOutputFeedbacksResponse {
    return {
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      feedbacks: globalThis.Array.isArray(object?.feedbacks)
        ? object.feedbacks.map((e: any) => Feedback.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListEpisodePageProcessOutputFeedbacksResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.feedbacks?.length) {
      obj.feedbacks = message.feedbacks.map((e) => Feedback.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodePageProcessOutputFeedbacksResponse>, I>>(
    base?: I,
  ): ListEpisodePageProcessOutputFeedbacksResponse {
    return ListEpisodePageProcessOutputFeedbacksResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodePageProcessOutputFeedbacksResponse>, I>>(
    object: I,
  ): ListEpisodePageProcessOutputFeedbacksResponse {
    const message = createBaseListEpisodePageProcessOutputFeedbacksResponse();
    message.totalCount = object.totalCount ?? 0;
    message.feedbacks = object.feedbacks?.map((e) => Feedback.fromPartial(e)) || [];
    return message;
  },
};

export interface FeedbackService {
  /** 피드백 생성 */
  CreateFeedback(request: CreateFeedbackRequest): Promise<Feedback>;
  /** 피드백 삭제 */
  DeleteFeedback(request: DeleteFeedbackRequest): Promise<Empty>;
  /** 피드백 조회 */
  GetFeedback(request: GetFeedbackRequest): Promise<Feedback>;
  /** 피드백 업데이트 */
  UpdateFeedback(request: UpdateFeedbackRequest): Promise<Feedback>;
  /** 에피소드 피드백 리스트 조회 (// TODO: episode.proto로 이동 예정) */
  ListEpisodePageProcessOutputFeedbacks(
    request: ListEpisodePageProcessOutputFeedbacksRequest,
  ): Promise<ListEpisodePageProcessOutputFeedbacksResponse>;
}

export const FeedbackServiceServiceName = "webtoon_viewer.rpc.v1.FeedbackService";
export class FeedbackServiceClientImpl implements FeedbackService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || FeedbackServiceServiceName;
    this.rpc = rpc;
    this.CreateFeedback = this.CreateFeedback.bind(this);
    this.DeleteFeedback = this.DeleteFeedback.bind(this);
    this.GetFeedback = this.GetFeedback.bind(this);
    this.UpdateFeedback = this.UpdateFeedback.bind(this);
    this.ListEpisodePageProcessOutputFeedbacks = this.ListEpisodePageProcessOutputFeedbacks.bind(this);
  }
  CreateFeedback(request: CreateFeedbackRequest): Promise<Feedback> {
    const data = CreateFeedbackRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateFeedback", data);
    return promise.then((data) => Feedback.decode(_m0.Reader.create(data)));
  }

  DeleteFeedback(request: DeleteFeedbackRequest): Promise<Empty> {
    const data = DeleteFeedbackRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeleteFeedback", data);
    return promise.then((data) => Empty.decode(_m0.Reader.create(data)));
  }

  GetFeedback(request: GetFeedbackRequest): Promise<Feedback> {
    const data = GetFeedbackRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetFeedback", data);
    return promise.then((data) => Feedback.decode(_m0.Reader.create(data)));
  }

  UpdateFeedback(request: UpdateFeedbackRequest): Promise<Feedback> {
    const data = UpdateFeedbackRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateFeedback", data);
    return promise.then((data) => Feedback.decode(_m0.Reader.create(data)));
  }

  ListEpisodePageProcessOutputFeedbacks(
    request: ListEpisodePageProcessOutputFeedbacksRequest,
  ): Promise<ListEpisodePageProcessOutputFeedbacksResponse> {
    const data = ListEpisodePageProcessOutputFeedbacksRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListEpisodePageProcessOutputFeedbacks", data);
    return promise.then((data) => ListEpisodePageProcessOutputFeedbacksResponse.decode(_m0.Reader.create(data)));
  }
}

interface Rpc {
  request(service: string, method: string, data: Uint8Array): Promise<Uint8Array>;
}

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
