/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { EpisodePage } from "./types";

export interface DeleteEpisodePageRequest {
  /** 삭제할 회차-페이지 ID (파라미터) */
  episodePageId: number;
}

export interface UpdateEpisodePageRatingRequest {
  /** 업데이트 할 회차-페이지 ID (파라미터) */
  episodePageId: number;
  /** 순서 업데이트 */
  rating: number;
}

export interface UpdateEpisodePageCutCountRequest {
  /** 업데이트 할 회차-페이지 ID (파라미터) */
  episodePageId: number;
  /** cut_count */
  cutCount: number;
}

function createBaseDeleteEpisodePageRequest(): DeleteEpisodePageRequest {
  return { episodePageId: 0 };
}

export const DeleteEpisodePageRequest = {
  encode(message: DeleteEpisodePageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== 0) {
      writer.uint32(8).int64(message.episodePageId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeleteEpisodePageRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeleteEpisodePageRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodePageId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeleteEpisodePageRequest {
    return { episodePageId: isSet(object.episodePageId) ? globalThis.Number(object.episodePageId) : 0 };
  },

  toJSON(message: DeleteEpisodePageRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== undefined) {
      obj.episodePageId = Math.round(message.episodePageId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteEpisodePageRequest>, I>>(base?: I): DeleteEpisodePageRequest {
    return DeleteEpisodePageRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteEpisodePageRequest>, I>>(object: I): DeleteEpisodePageRequest {
    const message = createBaseDeleteEpisodePageRequest();
    message.episodePageId = object.episodePageId ?? 0;
    return message;
  },
};

function createBaseUpdateEpisodePageRatingRequest(): UpdateEpisodePageRatingRequest {
  return { episodePageId: 0, rating: 0 };
}

export const UpdateEpisodePageRatingRequest = {
  encode(message: UpdateEpisodePageRatingRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== 0) {
      writer.uint32(8).int64(message.episodePageId);
    }
    if (message.rating !== 0) {
      writer.uint32(16).int32(message.rating);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateEpisodePageRatingRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateEpisodePageRatingRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodePageId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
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

  fromJSON(object: any): UpdateEpisodePageRatingRequest {
    return {
      episodePageId: isSet(object.episodePageId) ? globalThis.Number(object.episodePageId) : 0,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : 0,
    };
  },

  toJSON(message: UpdateEpisodePageRatingRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== undefined) {
      obj.episodePageId = Math.round(message.episodePageId);
    }
    if (message.rating !== undefined) {
      obj.rating = Math.round(message.rating);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateEpisodePageRatingRequest>, I>>(base?: I): UpdateEpisodePageRatingRequest {
    return UpdateEpisodePageRatingRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateEpisodePageRatingRequest>, I>>(
    object: I,
  ): UpdateEpisodePageRatingRequest {
    const message = createBaseUpdateEpisodePageRatingRequest();
    message.episodePageId = object.episodePageId ?? 0;
    message.rating = object.rating ?? 0;
    return message;
  },
};

function createBaseUpdateEpisodePageCutCountRequest(): UpdateEpisodePageCutCountRequest {
  return { episodePageId: 0, cutCount: 0 };
}

export const UpdateEpisodePageCutCountRequest = {
  encode(message: UpdateEpisodePageCutCountRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== 0) {
      writer.uint32(8).int64(message.episodePageId);
    }
    if (message.cutCount !== 0) {
      writer.uint32(16).int32(message.cutCount);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateEpisodePageCutCountRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateEpisodePageCutCountRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodePageId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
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

  fromJSON(object: any): UpdateEpisodePageCutCountRequest {
    return {
      episodePageId: isSet(object.episodePageId) ? globalThis.Number(object.episodePageId) : 0,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : 0,
    };
  },

  toJSON(message: UpdateEpisodePageCutCountRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== undefined) {
      obj.episodePageId = Math.round(message.episodePageId);
    }
    if (message.cutCount !== undefined) {
      obj.cutCount = Math.round(message.cutCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateEpisodePageCutCountRequest>, I>>(
    base?: I,
  ): UpdateEpisodePageCutCountRequest {
    return UpdateEpisodePageCutCountRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateEpisodePageCutCountRequest>, I>>(
    object: I,
  ): UpdateEpisodePageCutCountRequest {
    const message = createBaseUpdateEpisodePageCutCountRequest();
    message.episodePageId = object.episodePageId ?? 0;
    message.cutCount = object.cutCount ?? 0;
    return message;
  },
};

export interface EpisodePageService {
  /** 회차 페이지 삭제 */
  DeleteEpisodePage(request: DeleteEpisodePageRequest): Promise<Empty>;
  /** 회차 페이지 순서 수정 */
  UpdateEpisodePageRating(request: UpdateEpisodePageRatingRequest): Promise<EpisodePage>;
  /** 회차 페이지 컷 개수 수정 */
  UpdateEpisodePageCutCount(request: UpdateEpisodePageCutCountRequest): Promise<EpisodePage>;
}

export const EpisodePageServiceServiceName = "webtoon_viewer.rpc.v1.EpisodePageService";
export class EpisodePageServiceClientImpl implements EpisodePageService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || EpisodePageServiceServiceName;
    this.rpc = rpc;
    this.DeleteEpisodePage = this.DeleteEpisodePage.bind(this);
    this.UpdateEpisodePageRating = this.UpdateEpisodePageRating.bind(this);
    this.UpdateEpisodePageCutCount = this.UpdateEpisodePageCutCount.bind(this);
  }
  DeleteEpisodePage(request: DeleteEpisodePageRequest): Promise<Empty> {
    const data = DeleteEpisodePageRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeleteEpisodePage", data);
    return promise.then((data) => Empty.decode(_m0.Reader.create(data)));
  }

  UpdateEpisodePageRating(request: UpdateEpisodePageRatingRequest): Promise<EpisodePage> {
    const data = UpdateEpisodePageRatingRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateEpisodePageRating", data);
    return promise.then((data) => EpisodePage.decode(_m0.Reader.create(data)));
  }

  UpdateEpisodePageCutCount(request: UpdateEpisodePageCutCountRequest): Promise<EpisodePage> {
    const data = UpdateEpisodePageCutCountRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateEpisodePageCutCount", data);
    return promise.then((data) => EpisodePage.decode(_m0.Reader.create(data)));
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
