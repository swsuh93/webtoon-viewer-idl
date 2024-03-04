/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { Status, statusFromJSON, statusToJSON } from "./enum";

export interface UpdateEpisodePageProcessRequest {
  pageProcessId: number;
  status: Status;
}

export interface BatchUpdateEpisodePageProcessRequest {
  /** 회차 ID (파라미터) */
  episodeId: number;
  /** 회차 공정 ID (파라미터) */
  episodeProcessId: number;
  /** 상태 */
  status: Status;
}

function createBaseUpdateEpisodePageProcessRequest(): UpdateEpisodePageProcessRequest {
  return { pageProcessId: 0, status: 0 };
}

export const UpdateEpisodePageProcessRequest = {
  encode(message: UpdateEpisodePageProcessRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessId !== 0) {
      writer.uint32(8).int64(message.pageProcessId);
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateEpisodePageProcessRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateEpisodePageProcessRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.pageProcessId = longToNumber(reader.int64() as Long);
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

  fromJSON(object: any): UpdateEpisodePageProcessRequest {
    return {
      pageProcessId: isSet(object.pageProcessId) ? globalThis.Number(object.pageProcessId) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
    };
  },

  toJSON(message: UpdateEpisodePageProcessRequest): unknown {
    const obj: any = {};
    if (message.pageProcessId !== undefined) {
      obj.pageProcessId = Math.round(message.pageProcessId);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateEpisodePageProcessRequest>, I>>(base?: I): UpdateEpisodePageProcessRequest {
    return UpdateEpisodePageProcessRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateEpisodePageProcessRequest>, I>>(
    object: I,
  ): UpdateEpisodePageProcessRequest {
    const message = createBaseUpdateEpisodePageProcessRequest();
    message.pageProcessId = object.pageProcessId ?? 0;
    message.status = object.status ?? 0;
    return message;
  },
};

function createBaseBatchUpdateEpisodePageProcessRequest(): BatchUpdateEpisodePageProcessRequest {
  return { episodeId: 0, episodeProcessId: 0, status: 0 };
}

export const BatchUpdateEpisodePageProcessRequest = {
  encode(message: BatchUpdateEpisodePageProcessRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
    }
    if (message.episodeProcessId !== 0) {
      writer.uint32(16).int64(message.episodeProcessId);
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): BatchUpdateEpisodePageProcessRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseBatchUpdateEpisodePageProcessRequest();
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

          message.episodeProcessId = longToNumber(reader.int64() as Long);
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

  fromJSON(object: any): BatchUpdateEpisodePageProcessRequest {
    return {
      episodeId: isSet(object.episodeId) ? globalThis.Number(object.episodeId) : 0,
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.Number(object.episodeProcessId) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
    };
  },

  toJSON(message: BatchUpdateEpisodePageProcessRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== undefined) {
      obj.episodeId = Math.round(message.episodeId);
    }
    if (message.episodeProcessId !== undefined) {
      obj.episodeProcessId = Math.round(message.episodeProcessId);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<BatchUpdateEpisodePageProcessRequest>, I>>(
    base?: I,
  ): BatchUpdateEpisodePageProcessRequest {
    return BatchUpdateEpisodePageProcessRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<BatchUpdateEpisodePageProcessRequest>, I>>(
    object: I,
  ): BatchUpdateEpisodePageProcessRequest {
    const message = createBaseBatchUpdateEpisodePageProcessRequest();
    message.episodeId = object.episodeId ?? 0;
    message.episodeProcessId = object.episodeProcessId ?? 0;
    message.status = object.status ?? 0;
    return message;
  },
};

export interface PageProcessService {
  UpdateEpisodePageProcesses(request: UpdateEpisodePageProcessRequest): Promise<Empty>;
  /** 회차-공정별 공정-아웃풋이 존재하는 페이지-공정 모두 수정 */
  BatchUpdateEpisodePageProcesses(request: BatchUpdateEpisodePageProcessRequest): Promise<Empty>;
}

export const PageProcessServiceServiceName = "webtoon_viewer.rpc.v1.PageProcessService";
export class PageProcessServiceClientImpl implements PageProcessService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || PageProcessServiceServiceName;
    this.rpc = rpc;
    this.UpdateEpisodePageProcesses = this.UpdateEpisodePageProcesses.bind(this);
    this.BatchUpdateEpisodePageProcesses = this.BatchUpdateEpisodePageProcesses.bind(this);
  }
  UpdateEpisodePageProcesses(request: UpdateEpisodePageProcessRequest): Promise<Empty> {
    const data = UpdateEpisodePageProcessRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateEpisodePageProcesses", data);
    return promise.then((data) => Empty.decode(_m0.Reader.create(data)));
  }

  BatchUpdateEpisodePageProcesses(request: BatchUpdateEpisodePageProcessRequest): Promise<Empty> {
    const data = BatchUpdateEpisodePageProcessRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "BatchUpdateEpisodePageProcesses", data);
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
