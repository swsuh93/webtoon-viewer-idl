/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { Timestamp } from "../../../google/protobuf/timestamp";
import { FeedbackStatus, feedbackStatusFromJSON, feedbackStatusToJSON } from "./enum";
import { Image } from "./image";

export interface Feedback {
  id: number;
  creator: string;
  solver?:
    | string
    | undefined;
  /** 피드백 용 Status Enum */
  status: FeedbackStatus;
  createTime: Date | undefined;
  isCreator: boolean;
  message: string;
  isImage: boolean;
  fileCount: number;
  outputPath: string;
  /** 위치 찾아가는데 필요한 id */
  pageProcessOutputId: number;
}

export interface FeedbackDetail {
  id: number;
  creator: string;
  solver?: string | undefined;
  status: FeedbackStatus;
  createTime: Date | undefined;
  isCreator: boolean;
  coordinate: string;
  message: string;
  outputPath: string;
  image?: Image | undefined;
  files: FeedbackFiles[];
}

export interface FeedbackFiles {
  id: number;
  file: Image | undefined;
  filename: string;
}

export interface CreateFeedbackRequest {
  pageProcessOutputId: number;
  /** 좌표 */
  coordinate: string;
  message: string;
  image?: Image | undefined;
  files: Image[];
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

export interface ListFeedbacksRequest {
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
  /** Feedback 용 상태, 없으면 전체 / 요청용 분리? */
  status?: FeedbackStatus | undefined;
}

export interface ListFeedbacksResponse {
  /** 전체 feedback 개수 */
  totalCount: number;
  /** feedback 배열 정보 */
  feedbacks: Feedback[];
}

function createBaseFeedback(): Feedback {
  return {
    id: 0,
    creator: "",
    solver: undefined,
    status: 0,
    createTime: undefined,
    isCreator: false,
    message: "",
    isImage: false,
    fileCount: 0,
    outputPath: "",
    pageProcessOutputId: 0,
  };
}

export const Feedback = {
  encode(message: Feedback, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.creator !== "") {
      writer.uint32(18).string(message.creator);
    }
    if (message.solver !== undefined) {
      writer.uint32(26).string(message.solver);
    }
    if (message.status !== 0) {
      writer.uint32(32).int32(message.status);
    }
    if (message.createTime !== undefined) {
      Timestamp.encode(toTimestamp(message.createTime), writer.uint32(42).fork()).ldelim();
    }
    if (message.isCreator === true) {
      writer.uint32(48).bool(message.isCreator);
    }
    if (message.message !== "") {
      writer.uint32(58).string(message.message);
    }
    if (message.isImage === true) {
      writer.uint32(64).bool(message.isImage);
    }
    if (message.fileCount !== 0) {
      writer.uint32(72).int32(message.fileCount);
    }
    if (message.outputPath !== "") {
      writer.uint32(82).string(message.outputPath);
    }
    if (message.pageProcessOutputId !== 0) {
      writer.uint32(88).int64(message.pageProcessOutputId);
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

          message.creator = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.solver = reader.string();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.status = reader.int32() as any;
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.createTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }

          message.isCreator = reader.bool();
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }

          message.message = reader.string();
          continue;
        case 8:
          if (tag !== 64) {
            break;
          }

          message.isImage = reader.bool();
          continue;
        case 9:
          if (tag !== 72) {
            break;
          }

          message.fileCount = reader.int32();
          continue;
        case 10:
          if (tag !== 82) {
            break;
          }

          message.outputPath = reader.string();
          continue;
        case 11:
          if (tag !== 88) {
            break;
          }

          message.pageProcessOutputId = longToNumber(reader.int64() as Long);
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
      creator: isSet(object.creator) ? globalThis.String(object.creator) : "",
      solver: isSet(object.solver) ? globalThis.String(object.solver) : undefined,
      status: isSet(object.status) ? feedbackStatusFromJSON(object.status) : 0,
      createTime: isSet(object.createTime) ? fromJsonTimestamp(object.createTime) : undefined,
      isCreator: isSet(object.isCreator) ? globalThis.Boolean(object.isCreator) : false,
      message: isSet(object.message) ? globalThis.String(object.message) : "",
      isImage: isSet(object.isImage) ? globalThis.Boolean(object.isImage) : false,
      fileCount: isSet(object.fileCount) ? globalThis.Number(object.fileCount) : 0,
      outputPath: isSet(object.outputPath) ? globalThis.String(object.outputPath) : "",
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? globalThis.Number(object.pageProcessOutputId) : 0,
    };
  },

  toJSON(message: Feedback): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.creator !== undefined) {
      obj.creator = message.creator;
    }
    if (message.solver !== undefined) {
      obj.solver = message.solver;
    }
    if (message.status !== undefined) {
      obj.status = feedbackStatusToJSON(message.status);
    }
    if (message.createTime !== undefined) {
      obj.createTime = message.createTime.toISOString();
    }
    if (message.isCreator !== undefined) {
      obj.isCreator = message.isCreator;
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    if (message.isImage !== undefined) {
      obj.isImage = message.isImage;
    }
    if (message.fileCount !== undefined) {
      obj.fileCount = Math.round(message.fileCount);
    }
    if (message.outputPath !== undefined) {
      obj.outputPath = message.outputPath;
    }
    if (message.pageProcessOutputId !== undefined) {
      obj.pageProcessOutputId = Math.round(message.pageProcessOutputId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<Feedback>, I>>(base?: I): Feedback {
    return Feedback.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<Feedback>, I>>(object: I): Feedback {
    const message = createBaseFeedback();
    message.id = object.id ?? 0;
    message.creator = object.creator ?? "";
    message.solver = object.solver ?? undefined;
    message.status = object.status ?? 0;
    message.createTime = object.createTime ?? undefined;
    message.isCreator = object.isCreator ?? false;
    message.message = object.message ?? "";
    message.isImage = object.isImage ?? false;
    message.fileCount = object.fileCount ?? 0;
    message.outputPath = object.outputPath ?? "";
    message.pageProcessOutputId = object.pageProcessOutputId ?? 0;
    return message;
  },
};

function createBaseFeedbackDetail(): FeedbackDetail {
  return {
    id: 0,
    creator: "",
    solver: undefined,
    status: 0,
    createTime: undefined,
    isCreator: false,
    coordinate: "",
    message: "",
    outputPath: "",
    image: undefined,
    files: [],
  };
}

export const FeedbackDetail = {
  encode(message: FeedbackDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.creator !== "") {
      writer.uint32(18).string(message.creator);
    }
    if (message.solver !== undefined) {
      writer.uint32(26).string(message.solver);
    }
    if (message.status !== 0) {
      writer.uint32(32).int32(message.status);
    }
    if (message.createTime !== undefined) {
      Timestamp.encode(toTimestamp(message.createTime), writer.uint32(42).fork()).ldelim();
    }
    if (message.isCreator === true) {
      writer.uint32(48).bool(message.isCreator);
    }
    if (message.coordinate !== "") {
      writer.uint32(58).string(message.coordinate);
    }
    if (message.message !== "") {
      writer.uint32(66).string(message.message);
    }
    if (message.outputPath !== "") {
      writer.uint32(74).string(message.outputPath);
    }
    if (message.image !== undefined) {
      Image.encode(message.image, writer.uint32(82).fork()).ldelim();
    }
    for (const v of message.files) {
      FeedbackFiles.encode(v!, writer.uint32(90).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): FeedbackDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseFeedbackDetail();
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

          message.creator = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.solver = reader.string();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.status = reader.int32() as any;
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.createTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }

          message.isCreator = reader.bool();
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }

          message.coordinate = reader.string();
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }

          message.message = reader.string();
          continue;
        case 9:
          if (tag !== 74) {
            break;
          }

          message.outputPath = reader.string();
          continue;
        case 10:
          if (tag !== 82) {
            break;
          }

          message.image = Image.decode(reader, reader.uint32());
          continue;
        case 11:
          if (tag !== 90) {
            break;
          }

          message.files.push(FeedbackFiles.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): FeedbackDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      creator: isSet(object.creator) ? globalThis.String(object.creator) : "",
      solver: isSet(object.solver) ? globalThis.String(object.solver) : undefined,
      status: isSet(object.status) ? feedbackStatusFromJSON(object.status) : 0,
      createTime: isSet(object.createTime) ? fromJsonTimestamp(object.createTime) : undefined,
      isCreator: isSet(object.isCreator) ? globalThis.Boolean(object.isCreator) : false,
      coordinate: isSet(object.coordinate) ? globalThis.String(object.coordinate) : "",
      message: isSet(object.message) ? globalThis.String(object.message) : "",
      outputPath: isSet(object.outputPath) ? globalThis.String(object.outputPath) : "",
      image: isSet(object.image) ? Image.fromJSON(object.image) : undefined,
      files: globalThis.Array.isArray(object?.files) ? object.files.map((e: any) => FeedbackFiles.fromJSON(e)) : [],
    };
  },

  toJSON(message: FeedbackDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.creator !== undefined) {
      obj.creator = message.creator;
    }
    if (message.solver !== undefined) {
      obj.solver = message.solver;
    }
    if (message.status !== undefined) {
      obj.status = feedbackStatusToJSON(message.status);
    }
    if (message.createTime !== undefined) {
      obj.createTime = message.createTime.toISOString();
    }
    if (message.isCreator !== undefined) {
      obj.isCreator = message.isCreator;
    }
    if (message.coordinate !== undefined) {
      obj.coordinate = message.coordinate;
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    if (message.outputPath !== undefined) {
      obj.outputPath = message.outputPath;
    }
    if (message.image !== undefined) {
      obj.image = Image.toJSON(message.image);
    }
    if (message.files?.length) {
      obj.files = message.files.map((e) => FeedbackFiles.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<FeedbackDetail>, I>>(base?: I): FeedbackDetail {
    return FeedbackDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<FeedbackDetail>, I>>(object: I): FeedbackDetail {
    const message = createBaseFeedbackDetail();
    message.id = object.id ?? 0;
    message.creator = object.creator ?? "";
    message.solver = object.solver ?? undefined;
    message.status = object.status ?? 0;
    message.createTime = object.createTime ?? undefined;
    message.isCreator = object.isCreator ?? false;
    message.coordinate = object.coordinate ?? "";
    message.message = object.message ?? "";
    message.outputPath = object.outputPath ?? "";
    message.image = (object.image !== undefined && object.image !== null) ? Image.fromPartial(object.image) : undefined;
    message.files = object.files?.map((e) => FeedbackFiles.fromPartial(e)) || [];
    return message;
  },
};

function createBaseFeedbackFiles(): FeedbackFiles {
  return { id: 0, file: undefined, filename: "" };
}

export const FeedbackFiles = {
  encode(message: FeedbackFiles, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.file !== undefined) {
      Image.encode(message.file, writer.uint32(18).fork()).ldelim();
    }
    if (message.filename !== "") {
      writer.uint32(26).string(message.filename);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): FeedbackFiles {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseFeedbackFiles();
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

          message.file = Image.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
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

  fromJSON(object: any): FeedbackFiles {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      file: isSet(object.file) ? Image.fromJSON(object.file) : undefined,
      filename: isSet(object.filename) ? globalThis.String(object.filename) : "",
    };
  },

  toJSON(message: FeedbackFiles): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.file !== undefined) {
      obj.file = Image.toJSON(message.file);
    }
    if (message.filename !== undefined) {
      obj.filename = message.filename;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<FeedbackFiles>, I>>(base?: I): FeedbackFiles {
    return FeedbackFiles.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<FeedbackFiles>, I>>(object: I): FeedbackFiles {
    const message = createBaseFeedbackFiles();
    message.id = object.id ?? 0;
    message.file = (object.file !== undefined && object.file !== null) ? Image.fromPartial(object.file) : undefined;
    message.filename = object.filename ?? "";
    return message;
  },
};

function createBaseCreateFeedbackRequest(): CreateFeedbackRequest {
  return { pageProcessOutputId: 0, coordinate: "", message: "", image: undefined, files: [] };
}

export const CreateFeedbackRequest = {
  encode(message: CreateFeedbackRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessOutputId !== 0) {
      writer.uint32(8).int64(message.pageProcessOutputId);
    }
    if (message.coordinate !== "") {
      writer.uint32(18).string(message.coordinate);
    }
    if (message.message !== "") {
      writer.uint32(26).string(message.message);
    }
    if (message.image !== undefined) {
      Image.encode(message.image, writer.uint32(34).fork()).ldelim();
    }
    for (const v of message.files) {
      Image.encode(v!, writer.uint32(42).fork()).ldelim();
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
          if (tag !== 8) {
            break;
          }

          message.pageProcessOutputId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.coordinate = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.message = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.image = Image.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.files.push(Image.decode(reader, reader.uint32()));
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
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? globalThis.Number(object.pageProcessOutputId) : 0,
      coordinate: isSet(object.coordinate) ? globalThis.String(object.coordinate) : "",
      message: isSet(object.message) ? globalThis.String(object.message) : "",
      image: isSet(object.image) ? Image.fromJSON(object.image) : undefined,
      files: globalThis.Array.isArray(object?.files) ? object.files.map((e: any) => Image.fromJSON(e)) : [],
    };
  },

  toJSON(message: CreateFeedbackRequest): unknown {
    const obj: any = {};
    if (message.pageProcessOutputId !== undefined) {
      obj.pageProcessOutputId = Math.round(message.pageProcessOutputId);
    }
    if (message.coordinate !== undefined) {
      obj.coordinate = message.coordinate;
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    if (message.image !== undefined) {
      obj.image = Image.toJSON(message.image);
    }
    if (message.files?.length) {
      obj.files = message.files.map((e) => Image.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateFeedbackRequest>, I>>(base?: I): CreateFeedbackRequest {
    return CreateFeedbackRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateFeedbackRequest>, I>>(object: I): CreateFeedbackRequest {
    const message = createBaseCreateFeedbackRequest();
    message.pageProcessOutputId = object.pageProcessOutputId ?? 0;
    message.coordinate = object.coordinate ?? "";
    message.message = object.message ?? "";
    message.image = (object.image !== undefined && object.image !== null) ? Image.fromPartial(object.image) : undefined;
    message.files = object.files?.map((e) => Image.fromPartial(e)) || [];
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

function createBaseListFeedbacksRequest(): ListFeedbacksRequest {
  return { episodeId: 0, skip: 0, limit: 0, episodeProcessId: undefined, status: undefined };
}

export const ListFeedbacksRequest = {
  encode(message: ListFeedbacksRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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

  decode(input: _m0.Reader | Uint8Array, length?: number): ListFeedbacksRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListFeedbacksRequest();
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

  fromJSON(object: any): ListFeedbacksRequest {
    return {
      episodeId: isSet(object.episodeId) ? globalThis.Number(object.episodeId) : 0,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.Number(object.episodeProcessId) : undefined,
      status: isSet(object.status) ? feedbackStatusFromJSON(object.status) : undefined,
    };
  },

  toJSON(message: ListFeedbacksRequest): unknown {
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

  create<I extends Exact<DeepPartial<ListFeedbacksRequest>, I>>(base?: I): ListFeedbacksRequest {
    return ListFeedbacksRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListFeedbacksRequest>, I>>(object: I): ListFeedbacksRequest {
    const message = createBaseListFeedbacksRequest();
    message.episodeId = object.episodeId ?? 0;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    message.episodeProcessId = object.episodeProcessId ?? undefined;
    message.status = object.status ?? undefined;
    return message;
  },
};

function createBaseListFeedbacksResponse(): ListFeedbacksResponse {
  return { totalCount: 0, feedbacks: [] };
}

export const ListFeedbacksResponse = {
  encode(message: ListFeedbacksResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.feedbacks) {
      Feedback.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListFeedbacksResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListFeedbacksResponse();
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

  fromJSON(object: any): ListFeedbacksResponse {
    return {
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      feedbacks: globalThis.Array.isArray(object?.feedbacks)
        ? object.feedbacks.map((e: any) => Feedback.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListFeedbacksResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.feedbacks?.length) {
      obj.feedbacks = message.feedbacks.map((e) => Feedback.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListFeedbacksResponse>, I>>(base?: I): ListFeedbacksResponse {
    return ListFeedbacksResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListFeedbacksResponse>, I>>(object: I): ListFeedbacksResponse {
    const message = createBaseListFeedbacksResponse();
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
  GetFeedback(request: GetFeedbackRequest): Promise<FeedbackDetail>;
  /** 피드백 업데이트 */
  UpdateFeedback(request: UpdateFeedbackRequest): Promise<Feedback>;
  /** 에피소드 피드백 리스트 조회 (// TODO: episode.proto로 이동 예정) */
  ListFeedbacks(request: ListFeedbacksRequest): Promise<ListFeedbacksResponse>;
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
    this.ListFeedbacks = this.ListFeedbacks.bind(this);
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

  GetFeedback(request: GetFeedbackRequest): Promise<FeedbackDetail> {
    const data = GetFeedbackRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetFeedback", data);
    return promise.then((data) => FeedbackDetail.decode(_m0.Reader.create(data)));
  }

  UpdateFeedback(request: UpdateFeedbackRequest): Promise<Feedback> {
    const data = UpdateFeedbackRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateFeedback", data);
    return promise.then((data) => Feedback.decode(_m0.Reader.create(data)));
  }

  ListFeedbacks(request: ListFeedbacksRequest): Promise<ListFeedbacksResponse> {
    const data = ListFeedbacksRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListFeedbacks", data);
    return promise.then((data) => ListFeedbacksResponse.decode(_m0.Reader.create(data)));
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
