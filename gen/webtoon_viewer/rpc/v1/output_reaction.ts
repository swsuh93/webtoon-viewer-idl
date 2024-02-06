/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import { Timestamp } from "../../../google/protobuf/timestamp";
import { Reaction, reactionFromJSON, reactionToJSON } from "./enum";
import Long = require("long");

export interface CreateOutputReactionRequest {
  pageProcessOutputId: string;
  reaction: Reaction;
}

export interface CreateOutputReactionResponse {
  outputReactionId: bigint;
  reaction: Reaction;
  nickname: string;
  updateTime: Date | undefined;
}

export interface UpdateOutputReactionRequest {
  outputReactionId: bigint;
  reaction: Reaction;
}

export interface UpdateOutputReactionResponse {
  outputReactionId: bigint;
  reaction: Reaction;
  updateTime: Date | undefined;
}

export interface DeleteOutputReactionRequest {
  outputReactionId: bigint;
}

export interface DeleteOutputReactionResponse {
  done: string;
}

function createBaseCreateOutputReactionRequest(): CreateOutputReactionRequest {
  return { pageProcessOutputId: "", reaction: 0 };
}

export const CreateOutputReactionRequest = {
  encode(message: CreateOutputReactionRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessOutputId !== "") {
      writer.uint32(10).string(message.pageProcessOutputId);
    }
    if (message.reaction !== 0) {
      writer.uint32(16).int32(message.reaction);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateOutputReactionRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateOutputReactionRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.pageProcessOutputId = reader.string();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.reaction = reader.int32() as any;
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreateOutputReactionRequest {
    return {
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? globalThis.String(object.pageProcessOutputId) : "",
      reaction: isSet(object.reaction) ? reactionFromJSON(object.reaction) : 0,
    };
  },

  toJSON(message: CreateOutputReactionRequest): unknown {
    const obj: any = {};
    if (message.pageProcessOutputId !== "") {
      obj.pageProcessOutputId = message.pageProcessOutputId;
    }
    if (message.reaction !== 0) {
      obj.reaction = reactionToJSON(message.reaction);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateOutputReactionRequest>, I>>(base?: I): CreateOutputReactionRequest {
    return CreateOutputReactionRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateOutputReactionRequest>, I>>(object: I): CreateOutputReactionRequest {
    const message = createBaseCreateOutputReactionRequest();
    message.pageProcessOutputId = object.pageProcessOutputId ?? "";
    message.reaction = object.reaction ?? 0;
    return message;
  },
};

function createBaseCreateOutputReactionResponse(): CreateOutputReactionResponse {
  return { outputReactionId: BigInt("0"), reaction: 0, nickname: "", updateTime: undefined };
}

export const CreateOutputReactionResponse = {
  encode(message: CreateOutputReactionResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.outputReactionId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.outputReactionId) !== message.outputReactionId) {
        throw new globalThis.Error("value provided for field message.outputReactionId of type int64 too large");
      }
      writer.uint32(8).int64(message.outputReactionId.toString());
    }
    if (message.reaction !== 0) {
      writer.uint32(16).int32(message.reaction);
    }
    if (message.nickname !== "") {
      writer.uint32(26).string(message.nickname);
    }
    if (message.updateTime !== undefined) {
      Timestamp.encode(toTimestamp(message.updateTime), writer.uint32(34).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateOutputReactionResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateOutputReactionResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.outputReactionId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.reaction = reader.int32() as any;
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.nickname = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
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

  fromJSON(object: any): CreateOutputReactionResponse {
    return {
      outputReactionId: isSet(object.outputReactionId) ? BigInt(object.outputReactionId) : BigInt("0"),
      reaction: isSet(object.reaction) ? reactionFromJSON(object.reaction) : 0,
      nickname: isSet(object.nickname) ? globalThis.String(object.nickname) : "",
      updateTime: isSet(object.updateTime) ? fromJsonTimestamp(object.updateTime) : undefined,
    };
  },

  toJSON(message: CreateOutputReactionResponse): unknown {
    const obj: any = {};
    if (message.outputReactionId !== BigInt("0")) {
      obj.outputReactionId = message.outputReactionId.toString();
    }
    if (message.reaction !== 0) {
      obj.reaction = reactionToJSON(message.reaction);
    }
    if (message.nickname !== "") {
      obj.nickname = message.nickname;
    }
    if (message.updateTime !== undefined) {
      obj.updateTime = message.updateTime.toISOString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateOutputReactionResponse>, I>>(base?: I): CreateOutputReactionResponse {
    return CreateOutputReactionResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateOutputReactionResponse>, I>>(object: I): CreateOutputReactionResponse {
    const message = createBaseCreateOutputReactionResponse();
    message.outputReactionId = object.outputReactionId ?? BigInt("0");
    message.reaction = object.reaction ?? 0;
    message.nickname = object.nickname ?? "";
    message.updateTime = object.updateTime ?? undefined;
    return message;
  },
};

function createBaseUpdateOutputReactionRequest(): UpdateOutputReactionRequest {
  return { outputReactionId: BigInt("0"), reaction: 0 };
}

export const UpdateOutputReactionRequest = {
  encode(message: UpdateOutputReactionRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.outputReactionId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.outputReactionId) !== message.outputReactionId) {
        throw new globalThis.Error("value provided for field message.outputReactionId of type int64 too large");
      }
      writer.uint32(8).int64(message.outputReactionId.toString());
    }
    if (message.reaction !== 0) {
      writer.uint32(16).int32(message.reaction);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateOutputReactionRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateOutputReactionRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.outputReactionId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.reaction = reader.int32() as any;
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): UpdateOutputReactionRequest {
    return {
      outputReactionId: isSet(object.outputReactionId) ? BigInt(object.outputReactionId) : BigInt("0"),
      reaction: isSet(object.reaction) ? reactionFromJSON(object.reaction) : 0,
    };
  },

  toJSON(message: UpdateOutputReactionRequest): unknown {
    const obj: any = {};
    if (message.outputReactionId !== BigInt("0")) {
      obj.outputReactionId = message.outputReactionId.toString();
    }
    if (message.reaction !== 0) {
      obj.reaction = reactionToJSON(message.reaction);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateOutputReactionRequest>, I>>(base?: I): UpdateOutputReactionRequest {
    return UpdateOutputReactionRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateOutputReactionRequest>, I>>(object: I): UpdateOutputReactionRequest {
    const message = createBaseUpdateOutputReactionRequest();
    message.outputReactionId = object.outputReactionId ?? BigInt("0");
    message.reaction = object.reaction ?? 0;
    return message;
  },
};

function createBaseUpdateOutputReactionResponse(): UpdateOutputReactionResponse {
  return { outputReactionId: BigInt("0"), reaction: 0, updateTime: undefined };
}

export const UpdateOutputReactionResponse = {
  encode(message: UpdateOutputReactionResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.outputReactionId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.outputReactionId) !== message.outputReactionId) {
        throw new globalThis.Error("value provided for field message.outputReactionId of type int64 too large");
      }
      writer.uint32(8).int64(message.outputReactionId.toString());
    }
    if (message.reaction !== 0) {
      writer.uint32(16).int32(message.reaction);
    }
    if (message.updateTime !== undefined) {
      Timestamp.encode(toTimestamp(message.updateTime), writer.uint32(26).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateOutputReactionResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateOutputReactionResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.outputReactionId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.reaction = reader.int32() as any;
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

  fromJSON(object: any): UpdateOutputReactionResponse {
    return {
      outputReactionId: isSet(object.outputReactionId) ? BigInt(object.outputReactionId) : BigInt("0"),
      reaction: isSet(object.reaction) ? reactionFromJSON(object.reaction) : 0,
      updateTime: isSet(object.updateTime) ? fromJsonTimestamp(object.updateTime) : undefined,
    };
  },

  toJSON(message: UpdateOutputReactionResponse): unknown {
    const obj: any = {};
    if (message.outputReactionId !== BigInt("0")) {
      obj.outputReactionId = message.outputReactionId.toString();
    }
    if (message.reaction !== 0) {
      obj.reaction = reactionToJSON(message.reaction);
    }
    if (message.updateTime !== undefined) {
      obj.updateTime = message.updateTime.toISOString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateOutputReactionResponse>, I>>(base?: I): UpdateOutputReactionResponse {
    return UpdateOutputReactionResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateOutputReactionResponse>, I>>(object: I): UpdateOutputReactionResponse {
    const message = createBaseUpdateOutputReactionResponse();
    message.outputReactionId = object.outputReactionId ?? BigInt("0");
    message.reaction = object.reaction ?? 0;
    message.updateTime = object.updateTime ?? undefined;
    return message;
  },
};

function createBaseDeleteOutputReactionRequest(): DeleteOutputReactionRequest {
  return { outputReactionId: BigInt("0") };
}

export const DeleteOutputReactionRequest = {
  encode(message: DeleteOutputReactionRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.outputReactionId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.outputReactionId) !== message.outputReactionId) {
        throw new globalThis.Error("value provided for field message.outputReactionId of type int64 too large");
      }
      writer.uint32(8).int64(message.outputReactionId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeleteOutputReactionRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeleteOutputReactionRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.outputReactionId = longToBigint(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeleteOutputReactionRequest {
    return { outputReactionId: isSet(object.outputReactionId) ? BigInt(object.outputReactionId) : BigInt("0") };
  },

  toJSON(message: DeleteOutputReactionRequest): unknown {
    const obj: any = {};
    if (message.outputReactionId !== BigInt("0")) {
      obj.outputReactionId = message.outputReactionId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteOutputReactionRequest>, I>>(base?: I): DeleteOutputReactionRequest {
    return DeleteOutputReactionRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteOutputReactionRequest>, I>>(object: I): DeleteOutputReactionRequest {
    const message = createBaseDeleteOutputReactionRequest();
    message.outputReactionId = object.outputReactionId ?? BigInt("0");
    return message;
  },
};

function createBaseDeleteOutputReactionResponse(): DeleteOutputReactionResponse {
  return { done: "" };
}

export const DeleteOutputReactionResponse = {
  encode(message: DeleteOutputReactionResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.done !== "") {
      writer.uint32(10).string(message.done);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeleteOutputReactionResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeleteOutputReactionResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.done = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeleteOutputReactionResponse {
    return { done: isSet(object.done) ? globalThis.String(object.done) : "" };
  },

  toJSON(message: DeleteOutputReactionResponse): unknown {
    const obj: any = {};
    if (message.done !== "") {
      obj.done = message.done;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteOutputReactionResponse>, I>>(base?: I): DeleteOutputReactionResponse {
    return DeleteOutputReactionResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteOutputReactionResponse>, I>>(object: I): DeleteOutputReactionResponse {
    const message = createBaseDeleteOutputReactionResponse();
    message.done = object.done ?? "";
    return message;
  },
};

export interface OutputReactionService {
  CreateOutputReaction(request: CreateOutputReactionRequest): Promise<CreateOutputReactionResponse>;
  UpdateOutputReaction(request: UpdateOutputReactionRequest): Promise<UpdateOutputReactionResponse>;
  DeleteReaction(request: DeleteOutputReactionRequest): Promise<DeleteOutputReactionResponse>;
}

export const OutputReactionServiceServiceName = "webtoon_viewer.rpc.v1.OutputReactionService";
export class OutputReactionServiceClientImpl implements OutputReactionService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || OutputReactionServiceServiceName;
    this.rpc = rpc;
    this.CreateOutputReaction = this.CreateOutputReaction.bind(this);
    this.UpdateOutputReaction = this.UpdateOutputReaction.bind(this);
    this.DeleteReaction = this.DeleteReaction.bind(this);
  }
  CreateOutputReaction(request: CreateOutputReactionRequest): Promise<CreateOutputReactionResponse> {
    const data = CreateOutputReactionRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateOutputReaction", data);
    return promise.then((data) => CreateOutputReactionResponse.decode(_m0.Reader.create(data)));
  }

  UpdateOutputReaction(request: UpdateOutputReactionRequest): Promise<UpdateOutputReactionResponse> {
    const data = UpdateOutputReactionRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateOutputReaction", data);
    return promise.then((data) => UpdateOutputReactionResponse.decode(_m0.Reader.create(data)));
  }

  DeleteReaction(request: DeleteOutputReactionRequest): Promise<DeleteOutputReactionResponse> {
    const data = DeleteOutputReactionRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeleteReaction", data);
    return promise.then((data) => DeleteOutputReactionResponse.decode(_m0.Reader.create(data)));
  }
}

interface Rpc {
  request(service: string, method: string, data: Uint8Array): Promise<Uint8Array>;
}

type Builtin = Date | Function | Uint8Array | string | number | boolean | bigint | undefined;

type DeepPartial<T> = T extends Builtin ? T
  : T extends globalThis.Array<infer U> ? globalThis.Array<DeepPartial<U>>
  : T extends ReadonlyArray<infer U> ? ReadonlyArray<DeepPartial<U>>
  : T extends {} ? { [K in keyof T]?: DeepPartial<T[K]> }
  : Partial<T>;

type KeysOfUnion<T> = T extends T ? keyof T : never;
type Exact<P, I extends P> = P extends Builtin ? P
  : P & { [K in keyof P]: Exact<P[K], I[K]> } & { [K in Exclude<keyof I, KeysOfUnion<P>>]: never };

function toTimestamp(date: Date): Timestamp {
  const seconds = BigInt(Math.trunc(date.getTime() / 1_000));
  const nanos = (date.getTime() % 1_000) * 1_000_000;
  return { seconds, nanos };
}

function fromTimestamp(t: Timestamp): Date {
  let millis = (globalThis.Number(t.seconds.toString()) || 0) * 1_000;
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

function longToBigint(long: Long) {
  return BigInt(long.toString());
}

if (_m0.util.Long !== Long) {
  _m0.util.Long = Long as any;
  _m0.configure();
}

function isSet(value: any): boolean {
  return value !== null && value !== undefined;
}
