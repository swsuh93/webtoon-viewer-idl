/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { Status, statusFromJSON, statusToJSON } from "./enum";
import { PageProcessOutputDetail } from "./page_process_output";

export interface EpisodePageProcess {
  /** 페이지-공정 ID */
  id: number;
  /** 페이지-공정 상태 */
  status: Status;
  /** 페이지 공정 이름 */
  name: string;
}

export interface EpisodePageProcessDetail {
  /** 페이지-공정 ID */
  id: number;
  /** 페이지-공정 상태 */
  status: Status;
  /** 에피소드-공정 ID */
  episodeProcessId: number;
  /** 페이지 공정 이름 */
  name: string;
  /** 최신 버전의 페이지-공정-아웃풋 목록 */
  pageProcessOutputDetails: PageProcessOutputDetail[];
  /** 현재 View 상태 */
  isView?:
    | boolean
    | undefined;
  /** 페이지-공정 순서 */
  rating: number;
}

export interface EpisodePage {
  id: number;
  /** 회차 페이지 순서 */
  rating: number;
  /** 회차 페이지 상태 */
  status: Status;
  /** 회차 페이지 컷 수 */
  cutCount?: number | undefined;
}

export interface EpisodePageDetail {
  /** 회차 페이지 ID */
  id: number;
  /** 회차 페이지 순서 */
  rating: number;
  /** 회차 페이지 상태 */
  status: Status;
  /** 회차 페이지 컷 수 */
  cutCount?:
    | number
    | undefined;
  /** 작업중인 공정 수 */
  pendingEpisodeProcessCount: number;
  /** 완료된 공정 수 */
  completeEpisodeProcessCount: number;
  /** 포함된 페이지 공정 */
  episodePageProcessDetails: EpisodePageProcessDetail[];
  /** 현재 View 상태 */
  isView?: boolean | undefined;
}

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

function createBaseEpisodePageProcess(): EpisodePageProcess {
  return { id: 0, status: 0, name: "" };
}

export const EpisodePageProcess = {
  encode(message: EpisodePageProcess, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    if (message.name !== "") {
      writer.uint32(26).string(message.name);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodePageProcess {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodePageProcess();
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

          message.status = reader.int32() as any;
          continue;
        case 3:
          if (tag !== 26) {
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

  fromJSON(object: any): EpisodePageProcess {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: EpisodePageProcess): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageProcess>, I>>(base?: I): EpisodePageProcess {
    return EpisodePageProcess.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageProcess>, I>>(object: I): EpisodePageProcess {
    const message = createBaseEpisodePageProcess();
    message.id = object.id ?? 0;
    message.status = object.status ?? 0;
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseEpisodePageProcessDetail(): EpisodePageProcessDetail {
  return {
    id: 0,
    status: 0,
    episodeProcessId: 0,
    name: "",
    pageProcessOutputDetails: [],
    isView: undefined,
    rating: 0,
  };
}

export const EpisodePageProcessDetail = {
  encode(message: EpisodePageProcessDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    if (message.episodeProcessId !== 0) {
      writer.uint32(24).int64(message.episodeProcessId);
    }
    if (message.name !== "") {
      writer.uint32(34).string(message.name);
    }
    for (const v of message.pageProcessOutputDetails) {
      PageProcessOutputDetail.encode(v!, writer.uint32(42).fork()).ldelim();
    }
    if (message.isView !== undefined) {
      writer.uint32(48).bool(message.isView);
    }
    if (message.rating !== 0) {
      writer.uint32(56).int32(message.rating);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodePageProcessDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodePageProcessDetail();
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

          message.status = reader.int32() as any;
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.episodeProcessId = longToNumber(reader.int64() as Long);
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.name = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.pageProcessOutputDetails.push(PageProcessOutputDetail.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }

          message.isView = reader.bool();
          continue;
        case 7:
          if (tag !== 56) {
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

  fromJSON(object: any): EpisodePageProcessDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.Number(object.episodeProcessId) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      pageProcessOutputDetails: globalThis.Array.isArray(object?.pageProcessOutputDetails)
        ? object.pageProcessOutputDetails.map((e: any) => PageProcessOutputDetail.fromJSON(e))
        : [],
      isView: isSet(object.isView) ? globalThis.Boolean(object.isView) : undefined,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : 0,
    };
  },

  toJSON(message: EpisodePageProcessDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    if (message.episodeProcessId !== undefined) {
      obj.episodeProcessId = Math.round(message.episodeProcessId);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.pageProcessOutputDetails?.length) {
      obj.pageProcessOutputDetails = message.pageProcessOutputDetails.map((e) => PageProcessOutputDetail.toJSON(e));
    }
    if (message.isView !== undefined) {
      obj.isView = message.isView;
    }
    if (message.rating !== undefined) {
      obj.rating = Math.round(message.rating);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageProcessDetail>, I>>(base?: I): EpisodePageProcessDetail {
    return EpisodePageProcessDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageProcessDetail>, I>>(object: I): EpisodePageProcessDetail {
    const message = createBaseEpisodePageProcessDetail();
    message.id = object.id ?? 0;
    message.status = object.status ?? 0;
    message.episodeProcessId = object.episodeProcessId ?? 0;
    message.name = object.name ?? "";
    message.pageProcessOutputDetails =
      object.pageProcessOutputDetails?.map((e) => PageProcessOutputDetail.fromPartial(e)) || [];
    message.isView = object.isView ?? undefined;
    message.rating = object.rating ?? 0;
    return message;
  },
};

function createBaseEpisodePage(): EpisodePage {
  return { id: 0, rating: 0, status: 0, cutCount: undefined };
}

export const EpisodePage = {
  encode(message: EpisodePage, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.rating !== 0) {
      writer.uint32(16).int64(message.rating);
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    if (message.cutCount !== undefined) {
      writer.uint32(32).int32(message.cutCount);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodePage {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodePage();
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

          message.rating = longToNumber(reader.int64() as Long);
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

  fromJSON(object: any): EpisodePage {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : undefined,
    };
  },

  toJSON(message: EpisodePage): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.rating !== undefined) {
      obj.rating = Math.round(message.rating);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    if (message.cutCount !== undefined) {
      obj.cutCount = Math.round(message.cutCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePage>, I>>(base?: I): EpisodePage {
    return EpisodePage.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePage>, I>>(object: I): EpisodePage {
    const message = createBaseEpisodePage();
    message.id = object.id ?? 0;
    message.rating = object.rating ?? 0;
    message.status = object.status ?? 0;
    message.cutCount = object.cutCount ?? undefined;
    return message;
  },
};

function createBaseEpisodePageDetail(): EpisodePageDetail {
  return {
    id: 0,
    rating: 0,
    status: 0,
    cutCount: undefined,
    pendingEpisodeProcessCount: 0,
    completeEpisodeProcessCount: 0,
    episodePageProcessDetails: [],
    isView: undefined,
  };
}

export const EpisodePageDetail = {
  encode(message: EpisodePageDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.rating !== 0) {
      writer.uint32(16).int64(message.rating);
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    if (message.cutCount !== undefined) {
      writer.uint32(32).int32(message.cutCount);
    }
    if (message.pendingEpisodeProcessCount !== 0) {
      writer.uint32(40).int32(message.pendingEpisodeProcessCount);
    }
    if (message.completeEpisodeProcessCount !== 0) {
      writer.uint32(48).int32(message.completeEpisodeProcessCount);
    }
    for (const v of message.episodePageProcessDetails) {
      EpisodePageProcessDetail.encode(v!, writer.uint32(58).fork()).ldelim();
    }
    if (message.isView !== undefined) {
      writer.uint32(64).bool(message.isView);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodePageDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodePageDetail();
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

          message.rating = longToNumber(reader.int64() as Long);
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

          message.cutCount = reader.int32();
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }

          message.pendingEpisodeProcessCount = reader.int32();
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }

          message.completeEpisodeProcessCount = reader.int32();
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }

          message.episodePageProcessDetails.push(EpisodePageProcessDetail.decode(reader, reader.uint32()));
          continue;
        case 8:
          if (tag !== 64) {
            break;
          }

          message.isView = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodePageDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : 0,
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : undefined,
      pendingEpisodeProcessCount: isSet(object.pendingEpisodeProcessCount)
        ? globalThis.Number(object.pendingEpisodeProcessCount)
        : 0,
      completeEpisodeProcessCount: isSet(object.completeEpisodeProcessCount)
        ? globalThis.Number(object.completeEpisodeProcessCount)
        : 0,
      episodePageProcessDetails: globalThis.Array.isArray(object?.episodePageProcessDetails)
        ? object.episodePageProcessDetails.map((e: any) => EpisodePageProcessDetail.fromJSON(e))
        : [],
      isView: isSet(object.isView) ? globalThis.Boolean(object.isView) : undefined,
    };
  },

  toJSON(message: EpisodePageDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.rating !== undefined) {
      obj.rating = Math.round(message.rating);
    }
    if (message.status !== undefined) {
      obj.status = statusToJSON(message.status);
    }
    if (message.cutCount !== undefined) {
      obj.cutCount = Math.round(message.cutCount);
    }
    if (message.pendingEpisodeProcessCount !== undefined) {
      obj.pendingEpisodeProcessCount = Math.round(message.pendingEpisodeProcessCount);
    }
    if (message.completeEpisodeProcessCount !== undefined) {
      obj.completeEpisodeProcessCount = Math.round(message.completeEpisodeProcessCount);
    }
    if (message.episodePageProcessDetails?.length) {
      obj.episodePageProcessDetails = message.episodePageProcessDetails.map((e) => EpisodePageProcessDetail.toJSON(e));
    }
    if (message.isView !== undefined) {
      obj.isView = message.isView;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageDetail>, I>>(base?: I): EpisodePageDetail {
    return EpisodePageDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageDetail>, I>>(object: I): EpisodePageDetail {
    const message = createBaseEpisodePageDetail();
    message.id = object.id ?? 0;
    message.rating = object.rating ?? 0;
    message.status = object.status ?? 0;
    message.cutCount = object.cutCount ?? undefined;
    message.pendingEpisodeProcessCount = object.pendingEpisodeProcessCount ?? 0;
    message.completeEpisodeProcessCount = object.completeEpisodeProcessCount ?? 0;
    message.episodePageProcessDetails =
      object.episodePageProcessDetails?.map((e) => EpisodePageProcessDetail.fromPartial(e)) || [];
    message.isView = object.isView ?? undefined;
    return message;
  },
};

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
