/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { ReactionType, reactionTypeFromJSON, reactionTypeToJSON } from "./enum";

export interface OutputReaction {
  id: number;
  /** 리액션 타입 */
  reactionType: ReactionType;
}

export interface OutputReactionStatistic {
  reactionType: ReactionType;
  reactionCount: number;
}

export interface CreateOutputReactionRequest {
  pageProcessOutputId: number;
  reactionType: ReactionType;
}

export interface DeleteOutputReactionRequest {
  /** 삭제할 아웃풋 리액션 ID (파라미터) */
  outputReactionId: number;
}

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

function createBaseCreateOutputReactionRequest(): CreateOutputReactionRequest {
  return { pageProcessOutputId: 0, reactionType: 0 };
}

export const CreateOutputReactionRequest = {
  encode(message: CreateOutputReactionRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessOutputId !== 0) {
      writer.uint32(8).int64(message.pageProcessOutputId);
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
          if (tag !== 8) {
            break;
          }

          message.pageProcessOutputId = longToNumber(reader.int64() as Long);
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
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? globalThis.Number(object.pageProcessOutputId) : 0,
      reactionType: isSet(object.reactionType) ? reactionTypeFromJSON(object.reactionType) : 0,
    };
  },

  toJSON(message: CreateOutputReactionRequest): unknown {
    const obj: any = {};
    if (message.pageProcessOutputId !== undefined) {
      obj.pageProcessOutputId = Math.round(message.pageProcessOutputId);
    }
    if (message.reactionType !== undefined) {
      obj.reactionType = reactionTypeToJSON(message.reactionType);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateOutputReactionRequest>, I>>(base?: I): CreateOutputReactionRequest {
    return CreateOutputReactionRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateOutputReactionRequest>, I>>(object: I): CreateOutputReactionRequest {
    const message = createBaseCreateOutputReactionRequest();
    message.pageProcessOutputId = object.pageProcessOutputId ?? 0;
    message.reactionType = object.reactionType ?? 0;
    return message;
  },
};

function createBaseDeleteOutputReactionRequest(): DeleteOutputReactionRequest {
  return { outputReactionId: 0 };
}

export const DeleteOutputReactionRequest = {
  encode(message: DeleteOutputReactionRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.outputReactionId !== 0) {
      writer.uint32(8).int64(message.outputReactionId);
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

          message.outputReactionId = longToNumber(reader.int64() as Long);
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
    return { outputReactionId: isSet(object.outputReactionId) ? globalThis.Number(object.outputReactionId) : 0 };
  },

  toJSON(message: DeleteOutputReactionRequest): unknown {
    const obj: any = {};
    if (message.outputReactionId !== undefined) {
      obj.outputReactionId = Math.round(message.outputReactionId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteOutputReactionRequest>, I>>(base?: I): DeleteOutputReactionRequest {
    return DeleteOutputReactionRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteOutputReactionRequest>, I>>(object: I): DeleteOutputReactionRequest {
    const message = createBaseDeleteOutputReactionRequest();
    message.outputReactionId = object.outputReactionId ?? 0;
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
