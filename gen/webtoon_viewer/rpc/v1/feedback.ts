/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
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
import { File } from "./file";
import { Feedback } from "./types";

export interface CreateFeedbackRequest {
  targetTable: FeedbackTargetTable;
  targetId: number;
  message: string;
  shape: FeedbackAreaShape;
  coords: string;
  areaImage?: File | undefined;
  type?: FeedbackDrawingType | undefined;
  drawingImage?: File | undefined;
  drawingFile?: File | undefined;
}

export interface DeleteFeedbackRequest {
  /** 삭제할 Feedback ID (파라미터) */
  feedbackId: number;
}

export interface GetFeedbackRequest {
  /** 조회할 Feedback ID (파라미터) */
  feedbackId: number;
}

export interface UpdateFeedbackStatusRequest {
  /** 수정할 Feedback ID (파라미터) */
  feedbackId: number;
  /** Feedback 용 Status */
  status: FeedbackStatus;
}

function createBaseCreateFeedbackRequest(): CreateFeedbackRequest {
  return {
    targetTable: 0,
    targetId: 0,
    message: "",
    shape: 0,
    coords: "",
    areaImage: undefined,
    type: undefined,
    drawingImage: undefined,
    drawingFile: undefined,
  };
}

export const CreateFeedbackRequest = {
  encode(message: CreateFeedbackRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.targetTable !== 0) {
      writer.uint32(8).int32(message.targetTable);
    }
    if (message.targetId !== 0) {
      writer.uint32(16).int64(message.targetId);
    }
    if (message.message !== "") {
      writer.uint32(26).string(message.message);
    }
    if (message.shape !== 0) {
      writer.uint32(32).int32(message.shape);
    }
    if (message.coords !== "") {
      writer.uint32(42).string(message.coords);
    }
    if (message.areaImage !== undefined) {
      File.encode(message.areaImage, writer.uint32(50).fork()).ldelim();
    }
    if (message.type !== undefined) {
      writer.uint32(56).int32(message.type);
    }
    if (message.drawingImage !== undefined) {
      File.encode(message.drawingImage, writer.uint32(66).fork()).ldelim();
    }
    if (message.drawingFile !== undefined) {
      File.encode(message.drawingFile, writer.uint32(74).fork()).ldelim();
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

          message.message = reader.string();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.shape = reader.int32() as any;
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.coords = reader.string();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.areaImage = File.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }

          message.type = reader.int32() as any;
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }

          message.drawingImage = File.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 74) {
            break;
          }

          message.drawingFile = File.decode(reader, reader.uint32());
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
      targetTable: isSet(object.targetTable) ? feedbackTargetTableFromJSON(object.targetTable) : 0,
      targetId: isSet(object.targetId) ? globalThis.Number(object.targetId) : 0,
      message: isSet(object.message) ? globalThis.String(object.message) : "",
      shape: isSet(object.shape) ? feedbackAreaShapeFromJSON(object.shape) : 0,
      coords: isSet(object.coords) ? globalThis.String(object.coords) : "",
      areaImage: isSet(object.areaImage) ? File.fromJSON(object.areaImage) : undefined,
      type: isSet(object.type) ? feedbackDrawingTypeFromJSON(object.type) : undefined,
      drawingImage: isSet(object.drawingImage) ? File.fromJSON(object.drawingImage) : undefined,
      drawingFile: isSet(object.drawingFile) ? File.fromJSON(object.drawingFile) : undefined,
    };
  },

  toJSON(message: CreateFeedbackRequest): unknown {
    const obj: any = {};
    if (message.targetTable !== undefined) {
      obj.targetTable = feedbackTargetTableToJSON(message.targetTable);
    }
    if (message.targetId !== undefined) {
      obj.targetId = Math.round(message.targetId);
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    if (message.shape !== undefined) {
      obj.shape = feedbackAreaShapeToJSON(message.shape);
    }
    if (message.coords !== undefined) {
      obj.coords = message.coords;
    }
    if (message.areaImage !== undefined) {
      obj.areaImage = File.toJSON(message.areaImage);
    }
    if (message.type !== undefined) {
      obj.type = feedbackDrawingTypeToJSON(message.type);
    }
    if (message.drawingImage !== undefined) {
      obj.drawingImage = File.toJSON(message.drawingImage);
    }
    if (message.drawingFile !== undefined) {
      obj.drawingFile = File.toJSON(message.drawingFile);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateFeedbackRequest>, I>>(base?: I): CreateFeedbackRequest {
    return CreateFeedbackRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateFeedbackRequest>, I>>(object: I): CreateFeedbackRequest {
    const message = createBaseCreateFeedbackRequest();
    message.targetTable = object.targetTable ?? 0;
    message.targetId = object.targetId ?? 0;
    message.message = object.message ?? "";
    message.shape = object.shape ?? 0;
    message.coords = object.coords ?? "";
    message.areaImage = (object.areaImage !== undefined && object.areaImage !== null)
      ? File.fromPartial(object.areaImage)
      : undefined;
    message.type = object.type ?? undefined;
    message.drawingImage = (object.drawingImage !== undefined && object.drawingImage !== null)
      ? File.fromPartial(object.drawingImage)
      : undefined;
    message.drawingFile = (object.drawingFile !== undefined && object.drawingFile !== null)
      ? File.fromPartial(object.drawingFile)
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

function createBaseUpdateFeedbackStatusRequest(): UpdateFeedbackStatusRequest {
  return { feedbackId: 0, status: 0 };
}

export const UpdateFeedbackStatusRequest = {
  encode(message: UpdateFeedbackStatusRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.feedbackId !== 0) {
      writer.uint32(8).int64(message.feedbackId);
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateFeedbackStatusRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateFeedbackStatusRequest();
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

  fromJSON(object: any): UpdateFeedbackStatusRequest {
    return {
      feedbackId: isSet(object.feedbackId) ? globalThis.Number(object.feedbackId) : 0,
      status: isSet(object.status) ? feedbackStatusFromJSON(object.status) : 0,
    };
  },

  toJSON(message: UpdateFeedbackStatusRequest): unknown {
    const obj: any = {};
    if (message.feedbackId !== undefined) {
      obj.feedbackId = Math.round(message.feedbackId);
    }
    if (message.status !== undefined) {
      obj.status = feedbackStatusToJSON(message.status);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateFeedbackStatusRequest>, I>>(base?: I): UpdateFeedbackStatusRequest {
    return UpdateFeedbackStatusRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateFeedbackStatusRequest>, I>>(object: I): UpdateFeedbackStatusRequest {
    const message = createBaseUpdateFeedbackStatusRequest();
    message.feedbackId = object.feedbackId ?? 0;
    message.status = object.status ?? 0;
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
  UpdateFeedbackStatus(request: UpdateFeedbackStatusRequest): Promise<Feedback>;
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
    this.UpdateFeedbackStatus = this.UpdateFeedbackStatus.bind(this);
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

  UpdateFeedbackStatus(request: UpdateFeedbackStatusRequest): Promise<Feedback> {
    const data = UpdateFeedbackStatusRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateFeedbackStatus", data);
    return promise.then((data) => Feedback.decode(_m0.Reader.create(data)));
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
