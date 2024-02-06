/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import { Timestamp } from "../../../google/protobuf/timestamp";
import { Status, statusFromJSON, statusToJSON } from "./enum";
import Long = require("long");

export interface GetEpisodeRequest {
  /** 회차 ID */
  episodeId: bigint;
}

export interface GetEpisodeResponse {
  /** 회차 ID */
  episodeId: bigint;
  /** 회차 명 */
  name: string;
  /** 회차 진행 상황 */
  status: Status;
  /** 회차 완료 시간(완료 된 경우) */
  completeTime:
    | Date
    | undefined;
  /** 회차-공정 목록 */
  processSpec: GetEpisodeResponseEpisodeProcessSpec[];
}

export interface GetEpisodeResponseEpisodeProcessSpec {
  /** 회차-공정 ID */
  episodeProcessId: bigint;
  /** 회차-공정 상태 */
  status: Status;
  /** 회차-공정 순서 */
  rating: bigint;
  /** 회차-공정 이름 */
  name: string;
}

export interface UpdateEpisodeRequest {
  /** 업데이트 할 회차 ID */
  episodeId: bigint;
  /** 수정 되는 회차 명 (optional) */
  name?:
    | string
    | undefined;
  /** 수정 되는 회차 상태 (optional) */
  status?: number | undefined;
}

export interface UpdateEpisodeResponse {
  /** 업데이트 된 회차 ID */
  episodeId: bigint;
  /** 수정된 회차 명 */
  name?:
    | string
    | undefined;
  /** 수정된 회차 상태 */
  status?:
    | number
    | undefined;
  /** 회차 완료 시간(완료 된 경우) */
  completeTime: Date | undefined;
}

export interface CreatePageRequest {
  /** 생성하는 episode_page의 회차 ID (파라미터) */
  episodeId: bigint;
}

export interface CreatePageResponse {
  /** 생성 된 episode_page의 ID */
  pageId: bigint;
}

export interface ListEpisodeProcessRequest {
  /**
   * 공정 단위 조회를 위한 리스트
   * 대상 회차 ID (파라미터)
   */
  episodeId: bigint;
  /** 대상 회차-공정 ID (파라미터) */
  episodeProcessId: bigint;
}

export interface ListEpisodeProcessResponse {
  /** 회차-공정 목록 */
  episodeProcess: ListEpisodeProcessResponsePageProcessSpec[];
}

/**
 * delete : 아웃풋의 모든 버전을 한번에 반환 할 것인지? - 해당 페이지에서 이미지 스왑(버전 별)할떄 유리
 * 1. 최신 버전만 반환 할 것인지? - 해당 페이지 최초 접근시 유리
 * 따로 페이지, 버전별 확인 할 수 있는 에딧 기능이 들어가면 1로 진행
 */
export interface ListEpisodeProcessResponseOutputReactionSpec {
  /** 리액션 ID */
  outputReactionId: bigint;
  /** 리액션 타입 */
  reaction: number;
  /** 리액션한 유저 닉네임 */
  nickname: string;
  /** 리액션한 시간 */
  updateTime: Date | undefined;
}

export interface ListEpisodeProcessResponsePageProcessOutputSpec {
  /** 페이지-공정-아웃풋 ID */
  pageProcessOutputId: bigint;
  /** 페이지-공정-아웃풋 버전 */
  version: number;
  /** 페이지-공정-아웃풋 이미지 key & url */
  outputImage: string;
  /** 해당 페이지-공정-아웃풋 리액션 목록 */
  reactions: ListEpisodeProcessResponseOutputReactionSpec[];
}

export interface ListEpisodeProcessResponsePageProcessSpec {
  /** 페이지-공정 ID */
  pageProcessId: bigint;
  /** 페이지-공정 상태 */
  status: Status;
  /**
   * 페이지-공정-아웃풋 목록
   * 최신 버전만 반환 하는 경우 1개만 반환
   * delete : 모든 버전을 반환 하는 경우 최신 버전이 가장 앞에 오도록 정렬
   */
  outputs: ListEpisodeProcessResponsePageProcessOutputSpec[];
}

export interface ListViewHistoriesRequest {
  /** 뷰 히스토리 조회를 회차 ID */
  episodeId: bigint;
  /** 뷰 히스토리 조회를 시작 인덱스 */
  start: number;
  /** 뷰 히스토리 조회시 최대 조회 개수 */
  limit: number;
}

export interface ListViewHistoriesResponse {
  viewHistories: ListViewHistoriesResponseViewHistorySpec[];
}

export interface ListViewHistoriesResponseViewHistorySpec {
  /** 뷰 히스토리 ID */
  viewHistoryId: string;
  /** 뷰 히스토리에 추가 된 유저 닉네임 */
  nickname: string;
  /** 뷰 히스토리 생성 시간 */
  createTime: string;
}

function createBaseGetEpisodeRequest(): GetEpisodeRequest {
  return { episodeId: BigInt("0") };
}

export const GetEpisodeRequest = {
  encode(message: GetEpisodeRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetEpisodeRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetEpisodeRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToBigint(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetEpisodeRequest {
    return { episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0") };
  },

  toJSON(message: GetEpisodeRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodeRequest>, I>>(base?: I): GetEpisodeRequest {
    return GetEpisodeRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodeRequest>, I>>(object: I): GetEpisodeRequest {
    const message = createBaseGetEpisodeRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
    return message;
  },
};

function createBaseGetEpisodeResponse(): GetEpisodeResponse {
  return { episodeId: BigInt("0"), name: "", status: 0, completeTime: undefined, processSpec: [] };
}

export const GetEpisodeResponse = {
  encode(message: GetEpisodeResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    if (message.completeTime !== undefined) {
      Timestamp.encode(toTimestamp(message.completeTime), writer.uint32(34).fork()).ldelim();
    }
    for (const v of message.processSpec) {
      GetEpisodeResponseEpisodeProcessSpec.encode(v!, writer.uint32(42).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetEpisodeResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetEpisodeResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToBigint(reader.int64() as Long);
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
          if (tag !== 34) {
            break;
          }

          message.completeTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.processSpec.push(GetEpisodeResponseEpisodeProcessSpec.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetEpisodeResponse {
    return {
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      completeTime: isSet(object.completeTime) ? fromJsonTimestamp(object.completeTime) : undefined,
      processSpec: globalThis.Array.isArray(object?.processSpec)
        ? object.processSpec.map((e: any) => GetEpisodeResponseEpisodeProcessSpec.fromJSON(e))
        : [],
    };
  },

  toJSON(message: GetEpisodeResponse): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.completeTime !== undefined) {
      obj.completeTime = message.completeTime.toISOString();
    }
    if (message.processSpec?.length) {
      obj.processSpec = message.processSpec.map((e) => GetEpisodeResponseEpisodeProcessSpec.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodeResponse>, I>>(base?: I): GetEpisodeResponse {
    return GetEpisodeResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodeResponse>, I>>(object: I): GetEpisodeResponse {
    const message = createBaseGetEpisodeResponse();
    message.episodeId = object.episodeId ?? BigInt("0");
    message.name = object.name ?? "";
    message.status = object.status ?? 0;
    message.completeTime = object.completeTime ?? undefined;
    message.processSpec = object.processSpec?.map((e) => GetEpisodeResponseEpisodeProcessSpec.fromPartial(e)) || [];
    return message;
  },
};

function createBaseGetEpisodeResponseEpisodeProcessSpec(): GetEpisodeResponseEpisodeProcessSpec {
  return { episodeProcessId: BigInt("0"), status: 0, rating: BigInt("0"), name: "" };
}

export const GetEpisodeResponseEpisodeProcessSpec = {
  encode(message: GetEpisodeResponseEpisodeProcessSpec, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeProcessId) !== message.episodeProcessId) {
        throw new globalThis.Error("value provided for field message.episodeProcessId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeProcessId.toString());
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    if (message.rating !== BigInt("0")) {
      if (BigInt.asIntN(64, message.rating) !== message.rating) {
        throw new globalThis.Error("value provided for field message.rating of type int64 too large");
      }
      writer.uint32(24).int64(message.rating.toString());
    }
    if (message.name !== "") {
      writer.uint32(34).string(message.name);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetEpisodeResponseEpisodeProcessSpec {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetEpisodeResponseEpisodeProcessSpec();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeProcessId = longToBigint(reader.int64() as Long);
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

          message.rating = longToBigint(reader.int64() as Long);
          continue;
        case 4:
          if (tag !== 34) {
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

  fromJSON(object: any): GetEpisodeResponseEpisodeProcessSpec {
    return {
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      rating: isSet(object.rating) ? BigInt(object.rating) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: GetEpisodeResponseEpisodeProcessSpec): unknown {
    const obj: any = {};
    if (message.episodeProcessId !== BigInt("0")) {
      obj.episodeProcessId = message.episodeProcessId.toString();
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.rating !== BigInt("0")) {
      obj.rating = message.rating.toString();
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodeResponseEpisodeProcessSpec>, I>>(
    base?: I,
  ): GetEpisodeResponseEpisodeProcessSpec {
    return GetEpisodeResponseEpisodeProcessSpec.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodeResponseEpisodeProcessSpec>, I>>(
    object: I,
  ): GetEpisodeResponseEpisodeProcessSpec {
    const message = createBaseGetEpisodeResponseEpisodeProcessSpec();
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.status = object.status ?? 0;
    message.rating = object.rating ?? BigInt("0");
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseUpdateEpisodeRequest(): UpdateEpisodeRequest {
  return { episodeId: BigInt("0"), name: undefined, status: undefined };
}

export const UpdateEpisodeRequest = {
  encode(message: UpdateEpisodeRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
    }
    if (message.name !== undefined) {
      writer.uint32(18).string(message.name);
    }
    if (message.status !== undefined) {
      writer.uint32(24).int32(message.status);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateEpisodeRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateEpisodeRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToBigint(reader.int64() as Long);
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

          message.status = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): UpdateEpisodeRequest {
    return {
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : undefined,
      status: isSet(object.status) ? globalThis.Number(object.status) : undefined,
    };
  },

  toJSON(message: UpdateEpisodeRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.status !== undefined) {
      obj.status = Math.round(message.status);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateEpisodeRequest>, I>>(base?: I): UpdateEpisodeRequest {
    return UpdateEpisodeRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateEpisodeRequest>, I>>(object: I): UpdateEpisodeRequest {
    const message = createBaseUpdateEpisodeRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
    message.name = object.name ?? undefined;
    message.status = object.status ?? undefined;
    return message;
  },
};

function createBaseUpdateEpisodeResponse(): UpdateEpisodeResponse {
  return { episodeId: BigInt("0"), name: undefined, status: undefined, completeTime: undefined };
}

export const UpdateEpisodeResponse = {
  encode(message: UpdateEpisodeResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
    }
    if (message.name !== undefined) {
      writer.uint32(18).string(message.name);
    }
    if (message.status !== undefined) {
      writer.uint32(24).int32(message.status);
    }
    if (message.completeTime !== undefined) {
      Timestamp.encode(toTimestamp(message.completeTime), writer.uint32(34).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateEpisodeResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateEpisodeResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToBigint(reader.int64() as Long);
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

          message.status = reader.int32();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.completeTime = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): UpdateEpisodeResponse {
    return {
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : undefined,
      status: isSet(object.status) ? globalThis.Number(object.status) : undefined,
      completeTime: isSet(object.completeTime) ? fromJsonTimestamp(object.completeTime) : undefined,
    };
  },

  toJSON(message: UpdateEpisodeResponse): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.status !== undefined) {
      obj.status = Math.round(message.status);
    }
    if (message.completeTime !== undefined) {
      obj.completeTime = message.completeTime.toISOString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateEpisodeResponse>, I>>(base?: I): UpdateEpisodeResponse {
    return UpdateEpisodeResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateEpisodeResponse>, I>>(object: I): UpdateEpisodeResponse {
    const message = createBaseUpdateEpisodeResponse();
    message.episodeId = object.episodeId ?? BigInt("0");
    message.name = object.name ?? undefined;
    message.status = object.status ?? undefined;
    message.completeTime = object.completeTime ?? undefined;
    return message;
  },
};

function createBaseCreatePageRequest(): CreatePageRequest {
  return { episodeId: BigInt("0") };
}

export const CreatePageRequest = {
  encode(message: CreatePageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreatePageRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreatePageRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToBigint(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreatePageRequest {
    return { episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0") };
  },

  toJSON(message: CreatePageRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreatePageRequest>, I>>(base?: I): CreatePageRequest {
    return CreatePageRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreatePageRequest>, I>>(object: I): CreatePageRequest {
    const message = createBaseCreatePageRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
    return message;
  },
};

function createBaseCreatePageResponse(): CreatePageResponse {
  return { pageId: BigInt("0") };
}

export const CreatePageResponse = {
  encode(message: CreatePageResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.pageId) !== message.pageId) {
        throw new globalThis.Error("value provided for field message.pageId of type int64 too large");
      }
      writer.uint32(8).int64(message.pageId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreatePageResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreatePageResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.pageId = longToBigint(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreatePageResponse {
    return { pageId: isSet(object.pageId) ? BigInt(object.pageId) : BigInt("0") };
  },

  toJSON(message: CreatePageResponse): unknown {
    const obj: any = {};
    if (message.pageId !== BigInt("0")) {
      obj.pageId = message.pageId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreatePageResponse>, I>>(base?: I): CreatePageResponse {
    return CreatePageResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreatePageResponse>, I>>(object: I): CreatePageResponse {
    const message = createBaseCreatePageResponse();
    message.pageId = object.pageId ?? BigInt("0");
    return message;
  },
};

function createBaseListEpisodeProcessRequest(): ListEpisodeProcessRequest {
  return { episodeId: BigInt("0"), episodeProcessId: BigInt("0") };
}

export const ListEpisodeProcessRequest = {
  encode(message: ListEpisodeProcessRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
    }
    if (message.episodeProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeProcessId) !== message.episodeProcessId) {
        throw new globalThis.Error("value provided for field message.episodeProcessId of type int64 too large");
      }
      writer.uint32(16).int64(message.episodeProcessId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodeProcessRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodeProcessRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.episodeProcessId = longToBigint(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListEpisodeProcessRequest {
    return {
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
    };
  },

  toJSON(message: ListEpisodeProcessRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    if (message.episodeProcessId !== BigInt("0")) {
      obj.episodeProcessId = message.episodeProcessId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodeProcessRequest>, I>>(base?: I): ListEpisodeProcessRequest {
    return ListEpisodeProcessRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodeProcessRequest>, I>>(object: I): ListEpisodeProcessRequest {
    const message = createBaseListEpisodeProcessRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    return message;
  },
};

function createBaseListEpisodeProcessResponse(): ListEpisodeProcessResponse {
  return { episodeProcess: [] };
}

export const ListEpisodeProcessResponse = {
  encode(message: ListEpisodeProcessResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    for (const v of message.episodeProcess) {
      ListEpisodeProcessResponsePageProcessSpec.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodeProcessResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodeProcessResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.episodeProcess.push(ListEpisodeProcessResponsePageProcessSpec.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListEpisodeProcessResponse {
    return {
      episodeProcess: globalThis.Array.isArray(object?.episodeProcess)
        ? object.episodeProcess.map((e: any) => ListEpisodeProcessResponsePageProcessSpec.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListEpisodeProcessResponse): unknown {
    const obj: any = {};
    if (message.episodeProcess?.length) {
      obj.episodeProcess = message.episodeProcess.map((e) => ListEpisodeProcessResponsePageProcessSpec.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodeProcessResponse>, I>>(base?: I): ListEpisodeProcessResponse {
    return ListEpisodeProcessResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodeProcessResponse>, I>>(object: I): ListEpisodeProcessResponse {
    const message = createBaseListEpisodeProcessResponse();
    message.episodeProcess =
      object.episodeProcess?.map((e) => ListEpisodeProcessResponsePageProcessSpec.fromPartial(e)) || [];
    return message;
  },
};

function createBaseListEpisodeProcessResponseOutputReactionSpec(): ListEpisodeProcessResponseOutputReactionSpec {
  return { outputReactionId: BigInt("0"), reaction: 0, nickname: "", updateTime: undefined };
}

export const ListEpisodeProcessResponseOutputReactionSpec = {
  encode(message: ListEpisodeProcessResponseOutputReactionSpec, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodeProcessResponseOutputReactionSpec {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodeProcessResponseOutputReactionSpec();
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

          message.reaction = reader.int32();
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

  fromJSON(object: any): ListEpisodeProcessResponseOutputReactionSpec {
    return {
      outputReactionId: isSet(object.outputReactionId) ? BigInt(object.outputReactionId) : BigInt("0"),
      reaction: isSet(object.reaction) ? globalThis.Number(object.reaction) : 0,
      nickname: isSet(object.nickname) ? globalThis.String(object.nickname) : "",
      updateTime: isSet(object.updateTime) ? fromJsonTimestamp(object.updateTime) : undefined,
    };
  },

  toJSON(message: ListEpisodeProcessResponseOutputReactionSpec): unknown {
    const obj: any = {};
    if (message.outputReactionId !== BigInt("0")) {
      obj.outputReactionId = message.outputReactionId.toString();
    }
    if (message.reaction !== 0) {
      obj.reaction = Math.round(message.reaction);
    }
    if (message.nickname !== "") {
      obj.nickname = message.nickname;
    }
    if (message.updateTime !== undefined) {
      obj.updateTime = message.updateTime.toISOString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodeProcessResponseOutputReactionSpec>, I>>(
    base?: I,
  ): ListEpisodeProcessResponseOutputReactionSpec {
    return ListEpisodeProcessResponseOutputReactionSpec.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodeProcessResponseOutputReactionSpec>, I>>(
    object: I,
  ): ListEpisodeProcessResponseOutputReactionSpec {
    const message = createBaseListEpisodeProcessResponseOutputReactionSpec();
    message.outputReactionId = object.outputReactionId ?? BigInt("0");
    message.reaction = object.reaction ?? 0;
    message.nickname = object.nickname ?? "";
    message.updateTime = object.updateTime ?? undefined;
    return message;
  },
};

function createBaseListEpisodeProcessResponsePageProcessOutputSpec(): ListEpisodeProcessResponsePageProcessOutputSpec {
  return { pageProcessOutputId: BigInt("0"), version: 0, outputImage: "", reactions: [] };
}

export const ListEpisodeProcessResponsePageProcessOutputSpec = {
  encode(
    message: ListEpisodeProcessResponsePageProcessOutputSpec,
    writer: _m0.Writer = _m0.Writer.create(),
  ): _m0.Writer {
    if (message.pageProcessOutputId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.pageProcessOutputId) !== message.pageProcessOutputId) {
        throw new globalThis.Error("value provided for field message.pageProcessOutputId of type int64 too large");
      }
      writer.uint32(8).int64(message.pageProcessOutputId.toString());
    }
    if (message.version !== 0) {
      writer.uint32(16).int32(message.version);
    }
    if (message.outputImage !== "") {
      writer.uint32(26).string(message.outputImage);
    }
    for (const v of message.reactions) {
      ListEpisodeProcessResponseOutputReactionSpec.encode(v!, writer.uint32(34).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodeProcessResponsePageProcessOutputSpec {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodeProcessResponsePageProcessOutputSpec();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.pageProcessOutputId = longToBigint(reader.int64() as Long);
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

          message.outputImage = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.reactions.push(ListEpisodeProcessResponseOutputReactionSpec.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListEpisodeProcessResponsePageProcessOutputSpec {
    return {
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? BigInt(object.pageProcessOutputId) : BigInt("0"),
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
      outputImage: isSet(object.outputImage) ? globalThis.String(object.outputImage) : "",
      reactions: globalThis.Array.isArray(object?.reactions)
        ? object.reactions.map((e: any) => ListEpisodeProcessResponseOutputReactionSpec.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListEpisodeProcessResponsePageProcessOutputSpec): unknown {
    const obj: any = {};
    if (message.pageProcessOutputId !== BigInt("0")) {
      obj.pageProcessOutputId = message.pageProcessOutputId.toString();
    }
    if (message.version !== 0) {
      obj.version = Math.round(message.version);
    }
    if (message.outputImage !== "") {
      obj.outputImage = message.outputImage;
    }
    if (message.reactions?.length) {
      obj.reactions = message.reactions.map((e) => ListEpisodeProcessResponseOutputReactionSpec.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodeProcessResponsePageProcessOutputSpec>, I>>(
    base?: I,
  ): ListEpisodeProcessResponsePageProcessOutputSpec {
    return ListEpisodeProcessResponsePageProcessOutputSpec.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodeProcessResponsePageProcessOutputSpec>, I>>(
    object: I,
  ): ListEpisodeProcessResponsePageProcessOutputSpec {
    const message = createBaseListEpisodeProcessResponsePageProcessOutputSpec();
    message.pageProcessOutputId = object.pageProcessOutputId ?? BigInt("0");
    message.version = object.version ?? 0;
    message.outputImage = object.outputImage ?? "";
    message.reactions = object.reactions?.map((e) => ListEpisodeProcessResponseOutputReactionSpec.fromPartial(e)) || [];
    return message;
  },
};

function createBaseListEpisodeProcessResponsePageProcessSpec(): ListEpisodeProcessResponsePageProcessSpec {
  return { pageProcessId: BigInt("0"), status: 0, outputs: [] };
}

export const ListEpisodeProcessResponsePageProcessSpec = {
  encode(message: ListEpisodeProcessResponsePageProcessSpec, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.pageProcessId) !== message.pageProcessId) {
        throw new globalThis.Error("value provided for field message.pageProcessId of type int64 too large");
      }
      writer.uint32(8).int64(message.pageProcessId.toString());
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    for (const v of message.outputs) {
      ListEpisodeProcessResponsePageProcessOutputSpec.encode(v!, writer.uint32(26).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodeProcessResponsePageProcessSpec {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodeProcessResponsePageProcessSpec();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.pageProcessId = longToBigint(reader.int64() as Long);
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

          message.outputs.push(ListEpisodeProcessResponsePageProcessOutputSpec.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListEpisodeProcessResponsePageProcessSpec {
    return {
      pageProcessId: isSet(object.pageProcessId) ? BigInt(object.pageProcessId) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      outputs: globalThis.Array.isArray(object?.outputs)
        ? object.outputs.map((e: any) => ListEpisodeProcessResponsePageProcessOutputSpec.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListEpisodeProcessResponsePageProcessSpec): unknown {
    const obj: any = {};
    if (message.pageProcessId !== BigInt("0")) {
      obj.pageProcessId = message.pageProcessId.toString();
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.outputs?.length) {
      obj.outputs = message.outputs.map((e) => ListEpisodeProcessResponsePageProcessOutputSpec.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodeProcessResponsePageProcessSpec>, I>>(
    base?: I,
  ): ListEpisodeProcessResponsePageProcessSpec {
    return ListEpisodeProcessResponsePageProcessSpec.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodeProcessResponsePageProcessSpec>, I>>(
    object: I,
  ): ListEpisodeProcessResponsePageProcessSpec {
    const message = createBaseListEpisodeProcessResponsePageProcessSpec();
    message.pageProcessId = object.pageProcessId ?? BigInt("0");
    message.status = object.status ?? 0;
    message.outputs = object.outputs?.map((e) => ListEpisodeProcessResponsePageProcessOutputSpec.fromPartial(e)) || [];
    return message;
  },
};

function createBaseListViewHistoriesRequest(): ListViewHistoriesRequest {
  return { episodeId: BigInt("0"), start: 0, limit: 0 };
}

export const ListViewHistoriesRequest = {
  encode(message: ListViewHistoriesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
    }
    if (message.start !== 0) {
      writer.uint32(16).int32(message.start);
    }
    if (message.limit !== 0) {
      writer.uint32(24).int32(message.limit);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListViewHistoriesRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListViewHistoriesRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.start = reader.int32();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.limit = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListViewHistoriesRequest {
    return {
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      start: isSet(object.start) ? globalThis.Number(object.start) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
    };
  },

  toJSON(message: ListViewHistoriesRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    if (message.start !== 0) {
      obj.start = Math.round(message.start);
    }
    if (message.limit !== 0) {
      obj.limit = Math.round(message.limit);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListViewHistoriesRequest>, I>>(base?: I): ListViewHistoriesRequest {
    return ListViewHistoriesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListViewHistoriesRequest>, I>>(object: I): ListViewHistoriesRequest {
    const message = createBaseListViewHistoriesRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
    message.start = object.start ?? 0;
    message.limit = object.limit ?? 0;
    return message;
  },
};

function createBaseListViewHistoriesResponse(): ListViewHistoriesResponse {
  return { viewHistories: [] };
}

export const ListViewHistoriesResponse = {
  encode(message: ListViewHistoriesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    for (const v of message.viewHistories) {
      ListViewHistoriesResponseViewHistorySpec.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListViewHistoriesResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListViewHistoriesResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.viewHistories.push(ListViewHistoriesResponseViewHistorySpec.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListViewHistoriesResponse {
    return {
      viewHistories: globalThis.Array.isArray(object?.viewHistories)
        ? object.viewHistories.map((e: any) => ListViewHistoriesResponseViewHistorySpec.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListViewHistoriesResponse): unknown {
    const obj: any = {};
    if (message.viewHistories?.length) {
      obj.viewHistories = message.viewHistories.map((e) => ListViewHistoriesResponseViewHistorySpec.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListViewHistoriesResponse>, I>>(base?: I): ListViewHistoriesResponse {
    return ListViewHistoriesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListViewHistoriesResponse>, I>>(object: I): ListViewHistoriesResponse {
    const message = createBaseListViewHistoriesResponse();
    message.viewHistories = object.viewHistories?.map((e) => ListViewHistoriesResponseViewHistorySpec.fromPartial(e)) ||
      [];
    return message;
  },
};

function createBaseListViewHistoriesResponseViewHistorySpec(): ListViewHistoriesResponseViewHistorySpec {
  return { viewHistoryId: "", nickname: "", createTime: "" };
}

export const ListViewHistoriesResponseViewHistorySpec = {
  encode(message: ListViewHistoriesResponseViewHistorySpec, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.viewHistoryId !== "") {
      writer.uint32(10).string(message.viewHistoryId);
    }
    if (message.nickname !== "") {
      writer.uint32(18).string(message.nickname);
    }
    if (message.createTime !== "") {
      writer.uint32(26).string(message.createTime);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListViewHistoriesResponseViewHistorySpec {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListViewHistoriesResponseViewHistorySpec();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.viewHistoryId = reader.string();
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

          message.createTime = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListViewHistoriesResponseViewHistorySpec {
    return {
      viewHistoryId: isSet(object.viewHistoryId) ? globalThis.String(object.viewHistoryId) : "",
      nickname: isSet(object.nickname) ? globalThis.String(object.nickname) : "",
      createTime: isSet(object.createTime) ? globalThis.String(object.createTime) : "",
    };
  },

  toJSON(message: ListViewHistoriesResponseViewHistorySpec): unknown {
    const obj: any = {};
    if (message.viewHistoryId !== "") {
      obj.viewHistoryId = message.viewHistoryId;
    }
    if (message.nickname !== "") {
      obj.nickname = message.nickname;
    }
    if (message.createTime !== "") {
      obj.createTime = message.createTime;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListViewHistoriesResponseViewHistorySpec>, I>>(
    base?: I,
  ): ListViewHistoriesResponseViewHistorySpec {
    return ListViewHistoriesResponseViewHistorySpec.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListViewHistoriesResponseViewHistorySpec>, I>>(
    object: I,
  ): ListViewHistoriesResponseViewHistorySpec {
    const message = createBaseListViewHistoriesResponseViewHistorySpec();
    message.viewHistoryId = object.viewHistoryId ?? "";
    message.nickname = object.nickname ?? "";
    message.createTime = object.createTime ?? "";
    return message;
  },
};

export interface EpisodeService {
  /** 회차 정보 조회 */
  GetEpisode(request: GetEpisodeRequest): Promise<GetEpisodeResponse>;
  /** 회차 수정 */
  UpdateEpisode(request: UpdateEpisodeRequest): Promise<UpdateEpisodeResponse>;
  /** 페이지(컷) 생성 */
  CreatePage(request: CreatePageRequest): Promise<CreatePageResponse>;
  /** 공정 기준 전체 조회 */
  ListEpisodeProcess(request: ListEpisodeProcessRequest): Promise<ListEpisodeProcessResponse>;
  /** 회차 뷰 히스토리 조회 */
  ListViewHistories(request: ListViewHistoriesRequest): Promise<ListViewHistoriesResponse>;
}

export const EpisodeServiceServiceName = "webtoon_viewer.rpc.v1.EpisodeService";
export class EpisodeServiceClientImpl implements EpisodeService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || EpisodeServiceServiceName;
    this.rpc = rpc;
    this.GetEpisode = this.GetEpisode.bind(this);
    this.UpdateEpisode = this.UpdateEpisode.bind(this);
    this.CreatePage = this.CreatePage.bind(this);
    this.ListEpisodeProcess = this.ListEpisodeProcess.bind(this);
    this.ListViewHistories = this.ListViewHistories.bind(this);
  }
  GetEpisode(request: GetEpisodeRequest): Promise<GetEpisodeResponse> {
    const data = GetEpisodeRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetEpisode", data);
    return promise.then((data) => GetEpisodeResponse.decode(_m0.Reader.create(data)));
  }

  UpdateEpisode(request: UpdateEpisodeRequest): Promise<UpdateEpisodeResponse> {
    const data = UpdateEpisodeRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateEpisode", data);
    return promise.then((data) => UpdateEpisodeResponse.decode(_m0.Reader.create(data)));
  }

  CreatePage(request: CreatePageRequest): Promise<CreatePageResponse> {
    const data = CreatePageRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreatePage", data);
    return promise.then((data) => CreatePageResponse.decode(_m0.Reader.create(data)));
  }

  ListEpisodeProcess(request: ListEpisodeProcessRequest): Promise<ListEpisodeProcessResponse> {
    const data = ListEpisodeProcessRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListEpisodeProcess", data);
    return promise.then((data) => ListEpisodeProcessResponse.decode(_m0.Reader.create(data)));
  }

  ListViewHistories(request: ListViewHistoriesRequest): Promise<ListViewHistoriesResponse> {
    const data = ListViewHistoriesRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListViewHistories", data);
    return promise.then((data) => ListViewHistoriesResponse.decode(_m0.Reader.create(data)));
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
