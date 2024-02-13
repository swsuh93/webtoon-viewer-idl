/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { ReactionType, reactionTypeFromJSON, reactionTypeToJSON } from "./enum";
import Long = require("long");

export interface OutputReaction {
  id: bigint;
  /** 리액션 타입 */
  reactionType: ReactionType;
}

export interface OutputReactionStatistic {
  reactionType: ReactionType;
  reactionCount: number;
}

export interface CreateOutputReactionRequest {
  pageProcessOutputId: string;
  reactionType: ReactionType;
}

export interface DeleteOutputReactionRequest {
  /** 삭제할 아웃풋 리액션 ID (파라미터) */
  outputReactionId: bigint;
}

function createBaseOutputReaction(): OutputReaction {
  return { id: BigInt("0"), reactionType: 0 };
}

export const OutputReaction = {
  encode(message: OutputReaction, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== BigInt("0")) {
      if (BigInt.asIntN(64, message.id) !== message.id) {
        throw new globalThis.Error("value provided for field message.id of type int64 too large");
      }
      writer.uint32(8).int64(message.id.toString());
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

          message.id = longToBigint(reader.int64() as Long);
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
      id: isSet(object.id) ? BigInt(object.id) : BigInt("0"),
      reactionType: isSet(object.reactionType) ? reactionTypeFromJSON(object.reactionType) : 0,
    };
  },

  toJSON(message: OutputReaction): unknown {
    const obj: any = {};
    if (message.id !== BigInt("0")) {
      obj.id = message.id.toString();
    }
    if (message.reactionType !== 0) {
      obj.reactionType = reactionTypeToJSON(message.reactionType);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<OutputReaction>, I>>(base?: I): OutputReaction {
    return OutputReaction.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<OutputReaction>, I>>(object: I): OutputReaction {
    const message = createBaseOutputReaction();
    message.id = object.id ?? BigInt("0");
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
    if (message.reactionType !== 0) {
      obj.reactionType = reactionTypeToJSON(message.reactionType);
    }
    if (message.reactionCount !== 0) {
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

function createBaseCreateOutputReactionRequest(): CreateOutputReactionRequest {
  return { pageProcessOutputId: "", reactionType: 0 };
}

export const CreateOutputReactionRequest = {
  encode(message: CreateOutputReactionRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessOutputId !== "") {
      writer.uint32(10).string(message.pageProcessOutputId);
    }
    if (message.reactionType !== 0) {
      writer.uint32(16).int32(message.reactionType);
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

  fromJSON(object: any): CreateOutputReactionRequest {
    return {
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? globalThis.String(object.pageProcessOutputId) : "",
      reactionType: isSet(object.reactionType) ? reactionTypeFromJSON(object.reactionType) : 0,
    };
  },

  toJSON(message: CreateOutputReactionRequest): unknown {
    const obj: any = {};
    if (message.pageProcessOutputId !== "") {
      obj.pageProcessOutputId = message.pageProcessOutputId;
    }
    if (message.reactionType !== 0) {
      obj.reactionType = reactionTypeToJSON(message.reactionType);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateOutputReactionRequest>, I>>(base?: I): CreateOutputReactionRequest {
    return CreateOutputReactionRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateOutputReactionRequest>, I>>(object: I): CreateOutputReactionRequest {
    const message = createBaseCreateOutputReactionRequest();
    message.pageProcessOutputId = object.pageProcessOutputId ?? "";
    message.reactionType = object.reactionType ?? 0;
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

export interface OutputReactionService {
  CreateOutputReaction(request: CreateOutputReactionRequest): Promise<OutputReaction>;
  DeleteOutputReaction(request: DeleteOutputReactionRequest): Promise<Empty>;
}

export const OutputReactionServiceServiceName = "webtoon_viewer.rpc.v1.OutputReactionService";
export class OutputReactionServiceClientImpl implements OutputReactionService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || OutputReactionServiceServiceName;
    this.rpc = rpc;
    this.CreateOutputReaction = this.CreateOutputReaction.bind(this);
    this.DeleteOutputReaction = this.DeleteOutputReaction.bind(this);
  }
  CreateOutputReaction(request: CreateOutputReactionRequest): Promise<OutputReaction> {
    const data = CreateOutputReactionRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateOutputReaction", data);
    return promise.then((data) => OutputReaction.decode(_m0.Reader.create(data)));
  }

  DeleteOutputReaction(request: DeleteOutputReactionRequest): Promise<Empty> {
    const data = DeleteOutputReactionRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeleteOutputReaction", data);
    return promise.then((data) => Empty.decode(_m0.Reader.create(data)));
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
