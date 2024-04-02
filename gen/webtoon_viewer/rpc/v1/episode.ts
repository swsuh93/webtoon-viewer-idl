/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Timestamp } from "../../../google/protobuf/timestamp";
import { Status, statusFromJSON, statusToJSON } from "./enum";
import { EpisodePage, EpisodePageDetail } from "./episode_page";

export interface Episode {
  id: number;
  name: string;
  status: Status;
  /** 회차 페이지내 컷 수 합 */
  totalCutCount: number;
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

export interface GetEpisodeRequest {
  /** 회차 ID (파라미터) */
  episodeId: number;
}

export interface UpdateEpisodeRequest {
  /** 회차 ID (파라미터) */
  episodeId: number;
  /** 회차 이름 */
  name: string;
}

export interface UpdateEpisodeResponse {
  /** 회차 ID (파라미터) */
  episodeId: number;
  /** 회차 이름 */
  name: string;
}

export interface GetEpisodeResponse {
  episode:
    | Episode
    | undefined;
  /** 이전 회차 ID */
  previousEpisodeId?:
    | number
    | undefined;
  /** 다음 회차 ID */
  nextEpisodeId?:
    | number
    | undefined;
  /** 프로젝트 ID */
  projectId: number;
}

export interface CreateEpisodePageRequest {
  /** 생성하는 episode_page의 회차 ID (파라미터) */
  episodeId: number;
}

export interface ListViewHistoriesRequest {
  /** 뷰 히스토리 조회를 회차 ID (파라미터) */
  episodeId: number;
  /** 뷰 히스토리 조회를 시작 인덱스 (쿼리) */
  skip: number;
  /** 뷰 히스토리 조회시 최대 조회 개수 (쿼리) */
  limit: number;
}

export interface ListViewHistoriesResponse {
  /** 전체 뷰 히스토리 개수 */
  totalCount: number;
  /** 뷰 히스토리 배열 정보 */
  episodeViewHistories: EpisodeViewHistory[];
}

export interface ListEpisodePagesRequest {
  /** 회차 ID (파라미터) */
  episodeId: number;
}

export interface ListEpisodePagesResponse {
  /** 전체 회차 공정 수 */
  totalEpisodeProcessCount: number;
  /** 에피소드 페이지 정보 */
  episodePageDetails: EpisodePageDetail[];
}

function createBaseEpisode(): Episode {
  return { id: 0, name: "", status: 0, totalCutCount: 0 };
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
    if (message.totalCutCount !== 0) {
      writer.uint32(32).int32(message.totalCutCount);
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
        case 4:
          if (tag !== 32) {
            break;
          }

          message.totalCutCount = reader.int32();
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
      totalCutCount: isSet(object.totalCutCount) ? globalThis.Number(object.totalCutCount) : 0,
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
    if (message.totalCutCount !== undefined) {
      obj.totalCutCount = Math.round(message.totalCutCount);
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
    message.totalCutCount = object.totalCutCount ?? 0;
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

function createBaseGetEpisodeRequest(): GetEpisodeRequest {
  return { episodeId: 0 };
}

export const GetEpisodeRequest = {
  encode(message: GetEpisodeRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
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

          message.episodeId = longToNumber(reader.int64() as Long);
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
    return { episodeId: isSet(object.episodeId) ? globalThis.Number(object.episodeId) : 0 };
  },

  toJSON(message: GetEpisodeRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== undefined) {
      obj.episodeId = Math.round(message.episodeId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodeRequest>, I>>(base?: I): GetEpisodeRequest {
    return GetEpisodeRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodeRequest>, I>>(object: I): GetEpisodeRequest {
    const message = createBaseGetEpisodeRequest();
    message.episodeId = object.episodeId ?? 0;
    return message;
  },
};

function createBaseUpdateEpisodeRequest(): UpdateEpisodeRequest {
  return { episodeId: 0, name: "" };
}

export const UpdateEpisodeRequest = {
  encode(message: UpdateEpisodeRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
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

          message.episodeId = longToNumber(reader.int64() as Long);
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

  fromJSON(object: any): UpdateEpisodeRequest {
    return {
      episodeId: isSet(object.episodeId) ? globalThis.Number(object.episodeId) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: UpdateEpisodeRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== undefined) {
      obj.episodeId = Math.round(message.episodeId);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateEpisodeRequest>, I>>(base?: I): UpdateEpisodeRequest {
    return UpdateEpisodeRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateEpisodeRequest>, I>>(object: I): UpdateEpisodeRequest {
    const message = createBaseUpdateEpisodeRequest();
    message.episodeId = object.episodeId ?? 0;
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseUpdateEpisodeResponse(): UpdateEpisodeResponse {
  return { episodeId: 0, name: "" };
}

export const UpdateEpisodeResponse = {
  encode(message: UpdateEpisodeResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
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

          message.episodeId = longToNumber(reader.int64() as Long);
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

  fromJSON(object: any): UpdateEpisodeResponse {
    return {
      episodeId: isSet(object.episodeId) ? globalThis.Number(object.episodeId) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: UpdateEpisodeResponse): unknown {
    const obj: any = {};
    if (message.episodeId !== undefined) {
      obj.episodeId = Math.round(message.episodeId);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateEpisodeResponse>, I>>(base?: I): UpdateEpisodeResponse {
    return UpdateEpisodeResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateEpisodeResponse>, I>>(object: I): UpdateEpisodeResponse {
    const message = createBaseUpdateEpisodeResponse();
    message.episodeId = object.episodeId ?? 0;
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseGetEpisodeResponse(): GetEpisodeResponse {
  return { episode: undefined, previousEpisodeId: undefined, nextEpisodeId: undefined, projectId: 0 };
}

export const GetEpisodeResponse = {
  encode(message: GetEpisodeResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episode !== undefined) {
      Episode.encode(message.episode, writer.uint32(10).fork()).ldelim();
    }
    if (message.previousEpisodeId !== undefined) {
      writer.uint32(16).int64(message.previousEpisodeId);
    }
    if (message.nextEpisodeId !== undefined) {
      writer.uint32(24).int64(message.nextEpisodeId);
    }
    if (message.projectId !== 0) {
      writer.uint32(32).int64(message.projectId);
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
          if (tag !== 10) {
            break;
          }

          message.episode = Episode.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.previousEpisodeId = longToNumber(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.nextEpisodeId = longToNumber(reader.int64() as Long);
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.projectId = longToNumber(reader.int64() as Long);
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
      episode: isSet(object.episode) ? Episode.fromJSON(object.episode) : undefined,
      previousEpisodeId: isSet(object.previousEpisodeId) ? globalThis.Number(object.previousEpisodeId) : undefined,
      nextEpisodeId: isSet(object.nextEpisodeId) ? globalThis.Number(object.nextEpisodeId) : undefined,
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : 0,
    };
  },

  toJSON(message: GetEpisodeResponse): unknown {
    const obj: any = {};
    if (message.episode !== undefined) {
      obj.episode = Episode.toJSON(message.episode);
    }
    if (message.previousEpisodeId !== undefined) {
      obj.previousEpisodeId = Math.round(message.previousEpisodeId);
    }
    if (message.nextEpisodeId !== undefined) {
      obj.nextEpisodeId = Math.round(message.nextEpisodeId);
    }
    if (message.projectId !== undefined) {
      obj.projectId = Math.round(message.projectId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodeResponse>, I>>(base?: I): GetEpisodeResponse {
    return GetEpisodeResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodeResponse>, I>>(object: I): GetEpisodeResponse {
    const message = createBaseGetEpisodeResponse();
    message.episode = (object.episode !== undefined && object.episode !== null)
      ? Episode.fromPartial(object.episode)
      : undefined;
    message.previousEpisodeId = object.previousEpisodeId ?? undefined;
    message.nextEpisodeId = object.nextEpisodeId ?? undefined;
    message.projectId = object.projectId ?? 0;
    return message;
  },
};

function createBaseCreateEpisodePageRequest(): CreateEpisodePageRequest {
  return { episodeId: 0 };
}

export const CreateEpisodePageRequest = {
  encode(message: CreateEpisodePageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateEpisodePageRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateEpisodePageRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreateEpisodePageRequest {
    return { episodeId: isSet(object.episodeId) ? globalThis.Number(object.episodeId) : 0 };
  },

  toJSON(message: CreateEpisodePageRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== undefined) {
      obj.episodeId = Math.round(message.episodeId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateEpisodePageRequest>, I>>(base?: I): CreateEpisodePageRequest {
    return CreateEpisodePageRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateEpisodePageRequest>, I>>(object: I): CreateEpisodePageRequest {
    const message = createBaseCreateEpisodePageRequest();
    message.episodeId = object.episodeId ?? 0;
    return message;
  },
};

function createBaseListViewHistoriesRequest(): ListViewHistoriesRequest {
  return { episodeId: 0, skip: 0, limit: 0 };
}

export const ListViewHistoriesRequest = {
  encode(message: ListViewHistoriesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
    }
    if (message.skip !== 0) {
      writer.uint32(16).int32(message.skip);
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
      episodeId: isSet(object.episodeId) ? globalThis.Number(object.episodeId) : 0,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
    };
  },

  toJSON(message: ListViewHistoriesRequest): unknown {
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
    return obj;
  },

  create<I extends Exact<DeepPartial<ListViewHistoriesRequest>, I>>(base?: I): ListViewHistoriesRequest {
    return ListViewHistoriesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListViewHistoriesRequest>, I>>(object: I): ListViewHistoriesRequest {
    const message = createBaseListViewHistoriesRequest();
    message.episodeId = object.episodeId ?? 0;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    return message;
  },
};

function createBaseListViewHistoriesResponse(): ListViewHistoriesResponse {
  return { totalCount: 0, episodeViewHistories: [] };
}

export const ListViewHistoriesResponse = {
  encode(message: ListViewHistoriesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.episodeViewHistories) {
      EpisodeViewHistory.encode(v!, writer.uint32(18).fork()).ldelim();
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
          if (tag !== 8) {
            break;
          }

          message.totalCount = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.episodeViewHistories.push(EpisodeViewHistory.decode(reader, reader.uint32()));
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
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      episodeViewHistories: globalThis.Array.isArray(object?.episodeViewHistories)
        ? object.episodeViewHistories.map((e: any) => EpisodeViewHistory.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListViewHistoriesResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.episodeViewHistories?.length) {
      obj.episodeViewHistories = message.episodeViewHistories.map((e) => EpisodeViewHistory.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListViewHistoriesResponse>, I>>(base?: I): ListViewHistoriesResponse {
    return ListViewHistoriesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListViewHistoriesResponse>, I>>(object: I): ListViewHistoriesResponse {
    const message = createBaseListViewHistoriesResponse();
    message.totalCount = object.totalCount ?? 0;
    message.episodeViewHistories = object.episodeViewHistories?.map((e) => EpisodeViewHistory.fromPartial(e)) || [];
    return message;
  },
};

function createBaseListEpisodePagesRequest(): ListEpisodePagesRequest {
  return { episodeId: 0 };
}

export const ListEpisodePagesRequest = {
  encode(message: ListEpisodePagesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodePagesRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodePagesRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.episodeId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListEpisodePagesRequest {
    return { episodeId: isSet(object.episodeId) ? globalThis.Number(object.episodeId) : 0 };
  },

  toJSON(message: ListEpisodePagesRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== undefined) {
      obj.episodeId = Math.round(message.episodeId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodePagesRequest>, I>>(base?: I): ListEpisodePagesRequest {
    return ListEpisodePagesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodePagesRequest>, I>>(object: I): ListEpisodePagesRequest {
    const message = createBaseListEpisodePagesRequest();
    message.episodeId = object.episodeId ?? 0;
    return message;
  },
};

function createBaseListEpisodePagesResponse(): ListEpisodePagesResponse {
  return { totalEpisodeProcessCount: 0, episodePageDetails: [] };
}

export const ListEpisodePagesResponse = {
  encode(message: ListEpisodePagesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalEpisodeProcessCount !== 0) {
      writer.uint32(8).int32(message.totalEpisodeProcessCount);
    }
    for (const v of message.episodePageDetails) {
      EpisodePageDetail.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodePagesResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodePagesResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.totalEpisodeProcessCount = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.episodePageDetails.push(EpisodePageDetail.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListEpisodePagesResponse {
    return {
      totalEpisodeProcessCount: isSet(object.totalEpisodeProcessCount)
        ? globalThis.Number(object.totalEpisodeProcessCount)
        : 0,
      episodePageDetails: globalThis.Array.isArray(object?.episodePageDetails)
        ? object.episodePageDetails.map((e: any) => EpisodePageDetail.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListEpisodePagesResponse): unknown {
    const obj: any = {};
    if (message.totalEpisodeProcessCount !== undefined) {
      obj.totalEpisodeProcessCount = Math.round(message.totalEpisodeProcessCount);
    }
    if (message.episodePageDetails?.length) {
      obj.episodePageDetails = message.episodePageDetails.map((e) => EpisodePageDetail.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodePagesResponse>, I>>(base?: I): ListEpisodePagesResponse {
    return ListEpisodePagesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodePagesResponse>, I>>(object: I): ListEpisodePagesResponse {
    const message = createBaseListEpisodePagesResponse();
    message.totalEpisodeProcessCount = object.totalEpisodeProcessCount ?? 0;
    message.episodePageDetails = object.episodePageDetails?.map((e) => EpisodePageDetail.fromPartial(e)) || [];
    return message;
  },
};

export interface EpisodeService {
  /** 회차 정보 조회 */
  GetEpisode(request: GetEpisodeRequest): Promise<GetEpisodeResponse>;
  UpdateEpisode(request: UpdateEpisodeRequest): Promise<UpdateEpisodeResponse>;
  /** 페이지(컷) 생성 */
  CreateEpisodePage(request: CreateEpisodePageRequest): Promise<EpisodePage>;
  /** 회차 전체 네비게이션 용 조회 */
  ListEpisodePages(request: ListEpisodePagesRequest): Promise<ListEpisodePagesResponse>;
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
    this.CreateEpisodePage = this.CreateEpisodePage.bind(this);
    this.ListEpisodePages = this.ListEpisodePages.bind(this);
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

  CreateEpisodePage(request: CreateEpisodePageRequest): Promise<EpisodePage> {
    const data = CreateEpisodePageRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateEpisodePage", data);
    return promise.then((data) => EpisodePage.decode(_m0.Reader.create(data)));
  }

  ListEpisodePages(request: ListEpisodePagesRequest): Promise<ListEpisodePagesResponse> {
    const data = ListEpisodePagesRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListEpisodePages", data);
    return promise.then((data) => ListEpisodePagesResponse.decode(_m0.Reader.create(data)));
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
