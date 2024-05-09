/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { FeedbackStatus, feedbackStatusFromJSON, feedbackStatusToJSON } from "./enum";
import { EpisodeDetail, EpisodePage, EpisodePageDetail, EpisodeViewHistory, Feedback } from "./types";

export interface GetEpisodeRequest {
  /** 회차 ID (파라미터) */
  episodeId: number;
}

export interface UpdateEpisodeRequest {
  /** 회차 ID (파라미터) */
  episodeId: number;
  /** 회차 이름 */
  name: string;
  /** 회차 컷 수 사용 여부 */
  useEpisodeCutCount: boolean;
  /** 회차 컷 수 */
  cutCount?:
    | number
    | undefined;
  /** 트리트먼트 */
  treatment?: string | undefined;
}

export interface UpdateEpisodeResponse {
  /** 회차 ID (파라미터) */
  episodeId: number;
  /** 회차 이름 */
  name: string;
  /** 회차 컷 수 사용 여부 */
  useEpisodeCutCount: boolean;
  /** 회차 컷 수 */
  cutCount?:
    | number
    | undefined;
  /** 트리트먼트 */
  treatment?: string | undefined;
}

export interface GetEpisodeResponse {
  episode:
    | EpisodeDetail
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
  return { episodeId: 0, name: "", useEpisodeCutCount: false, cutCount: undefined, treatment: undefined };
}

export const UpdateEpisodeRequest = {
  encode(message: UpdateEpisodeRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.useEpisodeCutCount === true) {
      writer.uint32(24).bool(message.useEpisodeCutCount);
    }
    if (message.cutCount !== undefined) {
      writer.uint32(32).int32(message.cutCount);
    }
    if (message.treatment !== undefined) {
      writer.uint32(42).string(message.treatment);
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
        case 3:
          if (tag !== 24) {
            break;
          }

          message.useEpisodeCutCount = reader.bool();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.cutCount = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.treatment = reader.string();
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
      useEpisodeCutCount: isSet(object.useEpisodeCutCount) ? globalThis.Boolean(object.useEpisodeCutCount) : false,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : undefined,
      treatment: isSet(object.treatment) ? globalThis.String(object.treatment) : undefined,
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
    if (message.useEpisodeCutCount !== undefined) {
      obj.useEpisodeCutCount = message.useEpisodeCutCount;
    }
    if (message.cutCount !== undefined) {
      obj.cutCount = Math.round(message.cutCount);
    }
    if (message.treatment !== undefined) {
      obj.treatment = message.treatment;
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
    message.useEpisodeCutCount = object.useEpisodeCutCount ?? false;
    message.cutCount = object.cutCount ?? undefined;
    message.treatment = object.treatment ?? undefined;
    return message;
  },
};

function createBaseUpdateEpisodeResponse(): UpdateEpisodeResponse {
  return { episodeId: 0, name: "", useEpisodeCutCount: false, cutCount: undefined, treatment: undefined };
}

export const UpdateEpisodeResponse = {
  encode(message: UpdateEpisodeResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== 0) {
      writer.uint32(8).int64(message.episodeId);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.useEpisodeCutCount === true) {
      writer.uint32(24).bool(message.useEpisodeCutCount);
    }
    if (message.cutCount !== undefined) {
      writer.uint32(32).int32(message.cutCount);
    }
    if (message.treatment !== undefined) {
      writer.uint32(42).string(message.treatment);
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
        case 3:
          if (tag !== 24) {
            break;
          }

          message.useEpisodeCutCount = reader.bool();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.cutCount = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.treatment = reader.string();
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
      useEpisodeCutCount: isSet(object.useEpisodeCutCount) ? globalThis.Boolean(object.useEpisodeCutCount) : false,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : undefined,
      treatment: isSet(object.treatment) ? globalThis.String(object.treatment) : undefined,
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
    if (message.useEpisodeCutCount !== undefined) {
      obj.useEpisodeCutCount = message.useEpisodeCutCount;
    }
    if (message.cutCount !== undefined) {
      obj.cutCount = Math.round(message.cutCount);
    }
    if (message.treatment !== undefined) {
      obj.treatment = message.treatment;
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
    message.useEpisodeCutCount = object.useEpisodeCutCount ?? false;
    message.cutCount = object.cutCount ?? undefined;
    message.treatment = object.treatment ?? undefined;
    return message;
  },
};

function createBaseGetEpisodeResponse(): GetEpisodeResponse {
  return { episode: undefined, previousEpisodeId: undefined, nextEpisodeId: undefined, projectId: 0 };
}

export const GetEpisodeResponse = {
  encode(message: GetEpisodeResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episode !== undefined) {
      EpisodeDetail.encode(message.episode, writer.uint32(10).fork()).ldelim();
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

          message.episode = EpisodeDetail.decode(reader, reader.uint32());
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
      episode: isSet(object.episode) ? EpisodeDetail.fromJSON(object.episode) : undefined,
      previousEpisodeId: isSet(object.previousEpisodeId) ? globalThis.Number(object.previousEpisodeId) : undefined,
      nextEpisodeId: isSet(object.nextEpisodeId) ? globalThis.Number(object.nextEpisodeId) : undefined,
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : 0,
    };
  },

  toJSON(message: GetEpisodeResponse): unknown {
    const obj: any = {};
    if (message.episode !== undefined) {
      obj.episode = EpisodeDetail.toJSON(message.episode);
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
      ? EpisodeDetail.fromPartial(object.episode)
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
  /** 에피소드 피드백 리스트 조회 */
  ListEpisodePageProcessOutputFeedbacks(
    request: ListEpisodePageProcessOutputFeedbacksRequest,
  ): Promise<ListEpisodePageProcessOutputFeedbacksResponse>;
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
    this.ListEpisodePageProcessOutputFeedbacks = this.ListEpisodePageProcessOutputFeedbacks.bind(this);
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
