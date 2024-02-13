/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { Timestamp } from "../../../google/protobuf/timestamp";
import { Status, statusFromJSON, statusToJSON } from "./enum";
import { PageProcessOutputDetail } from "./page_process_output";
import Long = require("long");

export interface Episode {
  id: bigint;
  name: string;
  status: Status;
  /** 회차 완료 시간(완료 된 경우) */
  completeTime?:
    | Date
    | undefined;
  /** 회차에 등록 된 공정 별 진행 상황(완료 기준) */
  episodeProcesses: EpisodeProcessStatus[];
}

export interface EpisodeProcessStatus {
  episodeProcessId: bigint;
  /** 공정 이름 */
  name: string;
  /** 완료된 공정별 페이지 개수 */
  completePageCount: number;
}

export interface EpisodePage {
  id: bigint;
  /** 회차 페이지 순서 */
  rating: bigint;
  /** 회차 페이지 상태 */
  status: Status;
  /** 회차 페이지 컷 수 */
  cutCount: number;
}

export interface EpisodePageDetail {
  /** 회차 페이지 ID */
  id: bigint;
  /** 회차 페이지 순서 */
  rating: bigint;
  /** 회차 페이지 상태 */
  status: Status;
  /** 회차 페이지 컷 수 */
  cutCount: number;
  /** 작업중인 공정 수 */
  pendingEpisodeProcessCount: number;
  /** 완료된 공정 수 */
  completeEpisodeProcessCount: number;
  /** 포함된 페이지 공정 */
  episodePageProcessDetails: EpisodePageProcessDetail[];
}

export interface EpisodePageProcess {
  /** 페이지-공정 ID */
  id: bigint;
  /** 페이지-공정 상태 */
  status: Status;
  /** 페이지 공정 이름 */
  name: string;
}

export interface EpisodePageProcessDetail {
  /** 페이지-공정 ID */
  id: bigint;
  /** 페이지-공정 상태 */
  status: Status;
  /** 페이지 공정 이름 */
  name: string;
  /** 최신 버전의 페이지-공정-아웃풋 목록 */
  pageProcessOutputDetails: PageProcessOutputDetail | undefined;
}

export interface EpisodeViewHistory {
  /** 뷰 히스토리 ID */
  id: string;
  /** 뷰 히스토리에 추가 된 유저 닉네임 */
  nickname: string;
  /** 뷰 히스토리 생성 시간 */
  createTime: string;
}

export interface GetEpisodeRequest {
  /** 회차 ID (파라미터) */
  episodeId: bigint;
}

export interface GetEpisodeResponse {
  episode:
    | Episode
    | undefined;
  /** 이전 회차 ID */
  previousEpisodeId?:
    | bigint
    | undefined;
  /** 다음 회차 ID */
  nextEpisodeId?: bigint | undefined;
}

export interface CreateEpisodePageRequest {
  /** 생성하는 episode_page의 회차 ID (파라미터) */
  episodeId: bigint;
}

export interface DeleteEpisodePageRequest {
  /** 삭제할 회차-페이지 ID (파라미터) */
  episodePageId: bigint;
}

export interface UpdateEpisodePageRatingRequest {
  /** 업데이트 할 회차-페이지 ID (파라미터) */
  episodePageId: bigint;
  /** 순서 업데이트 */
  rating: number;
}

export interface UpdateEpisodePageCutCountRequest {
  /** 업데이트 할 회차-페이지 ID (파라미터) */
  episodePageId: bigint;
  /** cut_count */
  cutCount: number;
}

export interface ListViewHistoriesRequest {
  /** 뷰 히스토리 조회를 회차 ID (파라미터) */
  episodeId: bigint;
  /** 뷰 히스토리 조회를 시작 인덱스 (쿼리) */
  skip: number;
  /** 뷰 히스토리 조회시 최대 조회 개수 (쿼리) */
  limit: number;
}

export interface ListViewHistoriesResponse {
  episodeViewHistories: EpisodeViewHistory[];
}

export interface ListEpisodePagesRequest {
  /** 회차 ID (파라미터) */
  episodeId: bigint;
}

export interface ListEpisodePagesResponse {
  /** 전체 회차 공정 수 */
  totalEpisodeProcessCount: number;
  /** 에피소드 페이지 정보 */
  episodePageDetails: EpisodePageDetail[];
}

export interface BatchUpdateEpisodePageProcessRequest {
  /** 회차 ID (파라미터) */
  episodeId: bigint;
  /** 회차 공정 ID (파라미터) */
  episodeProcessId: bigint;
  /** 상태 */
  status: Status;
}

function createBaseEpisode(): Episode {
  return { id: BigInt("0"), name: "", status: 0, completeTime: undefined, episodeProcesses: [] };
}

export const Episode = {
  encode(message: Episode, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== BigInt("0")) {
      if (BigInt.asIntN(64, message.id) !== message.id) {
        throw new globalThis.Error("value provided for field message.id of type int64 too large");
      }
      writer.uint32(8).int64(message.id.toString());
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
    for (const v of message.episodeProcesses) {
      EpisodeProcessStatus.encode(v!, writer.uint32(42).fork()).ldelim();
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

          message.id = longToBigint(reader.int64() as Long);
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

          message.episodeProcesses.push(EpisodeProcessStatus.decode(reader, reader.uint32()));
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
      id: isSet(object.id) ? BigInt(object.id) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      completeTime: isSet(object.completeTime) ? fromJsonTimestamp(object.completeTime) : undefined,
      episodeProcesses: globalThis.Array.isArray(object?.episodeProcesses)
        ? object.episodeProcesses.map((e: any) => EpisodeProcessStatus.fromJSON(e))
        : [],
    };
  },

  toJSON(message: Episode): unknown {
    const obj: any = {};
    if (message.id !== BigInt("0")) {
      obj.id = message.id.toString();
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
    if (message.episodeProcesses?.length) {
      obj.episodeProcesses = message.episodeProcesses.map((e) => EpisodeProcessStatus.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<Episode>, I>>(base?: I): Episode {
    return Episode.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<Episode>, I>>(object: I): Episode {
    const message = createBaseEpisode();
    message.id = object.id ?? BigInt("0");
    message.name = object.name ?? "";
    message.status = object.status ?? 0;
    message.completeTime = object.completeTime ?? undefined;
    message.episodeProcesses = object.episodeProcesses?.map((e) => EpisodeProcessStatus.fromPartial(e)) || [];
    return message;
  },
};

function createBaseEpisodeProcessStatus(): EpisodeProcessStatus {
  return { episodeProcessId: BigInt("0"), name: "", completePageCount: 0 };
}

export const EpisodeProcessStatus = {
  encode(message: EpisodeProcessStatus, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeProcessId) !== message.episodeProcessId) {
        throw new globalThis.Error("value provided for field message.episodeProcessId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeProcessId.toString());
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

          message.episodeProcessId = longToBigint(reader.int64() as Long);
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
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      completePageCount: isSet(object.completePageCount) ? globalThis.Number(object.completePageCount) : 0,
    };
  },

  toJSON(message: EpisodeProcessStatus): unknown {
    const obj: any = {};
    if (message.episodeProcessId !== BigInt("0")) {
      obj.episodeProcessId = message.episodeProcessId.toString();
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    if (message.completePageCount !== 0) {
      obj.completePageCount = Math.round(message.completePageCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodeProcessStatus>, I>>(base?: I): EpisodeProcessStatus {
    return EpisodeProcessStatus.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodeProcessStatus>, I>>(object: I): EpisodeProcessStatus {
    const message = createBaseEpisodeProcessStatus();
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.name = object.name ?? "";
    message.completePageCount = object.completePageCount ?? 0;
    return message;
  },
};

function createBaseEpisodePage(): EpisodePage {
  return { id: BigInt("0"), rating: BigInt("0"), status: 0, cutCount: 0 };
}

export const EpisodePage = {
  encode(message: EpisodePage, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== BigInt("0")) {
      if (BigInt.asIntN(64, message.id) !== message.id) {
        throw new globalThis.Error("value provided for field message.id of type int64 too large");
      }
      writer.uint32(8).int64(message.id.toString());
    }
    if (message.rating !== BigInt("0")) {
      if (BigInt.asIntN(64, message.rating) !== message.rating) {
        throw new globalThis.Error("value provided for field message.rating of type int64 too large");
      }
      writer.uint32(16).int64(message.rating.toString());
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    if (message.cutCount !== 0) {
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

          message.id = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.rating = longToBigint(reader.int64() as Long);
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
      id: isSet(object.id) ? BigInt(object.id) : BigInt("0"),
      rating: isSet(object.rating) ? BigInt(object.rating) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : 0,
    };
  },

  toJSON(message: EpisodePage): unknown {
    const obj: any = {};
    if (message.id !== BigInt("0")) {
      obj.id = message.id.toString();
    }
    if (message.rating !== BigInt("0")) {
      obj.rating = message.rating.toString();
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.cutCount !== 0) {
      obj.cutCount = Math.round(message.cutCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePage>, I>>(base?: I): EpisodePage {
    return EpisodePage.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePage>, I>>(object: I): EpisodePage {
    const message = createBaseEpisodePage();
    message.id = object.id ?? BigInt("0");
    message.rating = object.rating ?? BigInt("0");
    message.status = object.status ?? 0;
    message.cutCount = object.cutCount ?? 0;
    return message;
  },
};

function createBaseEpisodePageDetail(): EpisodePageDetail {
  return {
    id: BigInt("0"),
    rating: BigInt("0"),
    status: 0,
    cutCount: 0,
    pendingEpisodeProcessCount: 0,
    completeEpisodeProcessCount: 0,
    episodePageProcessDetails: [],
  };
}

export const EpisodePageDetail = {
  encode(message: EpisodePageDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== BigInt("0")) {
      if (BigInt.asIntN(64, message.id) !== message.id) {
        throw new globalThis.Error("value provided for field message.id of type int64 too large");
      }
      writer.uint32(8).int64(message.id.toString());
    }
    if (message.rating !== BigInt("0")) {
      if (BigInt.asIntN(64, message.rating) !== message.rating) {
        throw new globalThis.Error("value provided for field message.rating of type int64 too large");
      }
      writer.uint32(16).int64(message.rating.toString());
    }
    if (message.status !== 0) {
      writer.uint32(24).int32(message.status);
    }
    if (message.cutCount !== 0) {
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

          message.id = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.rating = longToBigint(reader.int64() as Long);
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
      id: isSet(object.id) ? BigInt(object.id) : BigInt("0"),
      rating: isSet(object.rating) ? BigInt(object.rating) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : 0,
      pendingEpisodeProcessCount: isSet(object.pendingEpisodeProcessCount)
        ? globalThis.Number(object.pendingEpisodeProcessCount)
        : 0,
      completeEpisodeProcessCount: isSet(object.completeEpisodeProcessCount)
        ? globalThis.Number(object.completeEpisodeProcessCount)
        : 0,
      episodePageProcessDetails: globalThis.Array.isArray(object?.episodePageProcessDetails)
        ? object.episodePageProcessDetails.map((e: any) => EpisodePageProcessDetail.fromJSON(e))
        : [],
    };
  },

  toJSON(message: EpisodePageDetail): unknown {
    const obj: any = {};
    if (message.id !== BigInt("0")) {
      obj.id = message.id.toString();
    }
    if (message.rating !== BigInt("0")) {
      obj.rating = message.rating.toString();
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.cutCount !== 0) {
      obj.cutCount = Math.round(message.cutCount);
    }
    if (message.pendingEpisodeProcessCount !== 0) {
      obj.pendingEpisodeProcessCount = Math.round(message.pendingEpisodeProcessCount);
    }
    if (message.completeEpisodeProcessCount !== 0) {
      obj.completeEpisodeProcessCount = Math.round(message.completeEpisodeProcessCount);
    }
    if (message.episodePageProcessDetails?.length) {
      obj.episodePageProcessDetails = message.episodePageProcessDetails.map((e) => EpisodePageProcessDetail.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageDetail>, I>>(base?: I): EpisodePageDetail {
    return EpisodePageDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageDetail>, I>>(object: I): EpisodePageDetail {
    const message = createBaseEpisodePageDetail();
    message.id = object.id ?? BigInt("0");
    message.rating = object.rating ?? BigInt("0");
    message.status = object.status ?? 0;
    message.cutCount = object.cutCount ?? 0;
    message.pendingEpisodeProcessCount = object.pendingEpisodeProcessCount ?? 0;
    message.completeEpisodeProcessCount = object.completeEpisodeProcessCount ?? 0;
    message.episodePageProcessDetails =
      object.episodePageProcessDetails?.map((e) => EpisodePageProcessDetail.fromPartial(e)) || [];
    return message;
  },
};

function createBaseEpisodePageProcess(): EpisodePageProcess {
  return { id: BigInt("0"), status: 0, name: "" };
}

export const EpisodePageProcess = {
  encode(message: EpisodePageProcess, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== BigInt("0")) {
      if (BigInt.asIntN(64, message.id) !== message.id) {
        throw new globalThis.Error("value provided for field message.id of type int64 too large");
      }
      writer.uint32(8).int64(message.id.toString());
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

          message.id = longToBigint(reader.int64() as Long);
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
      id: isSet(object.id) ? BigInt(object.id) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: EpisodePageProcess): unknown {
    const obj: any = {};
    if (message.id !== BigInt("0")) {
      obj.id = message.id.toString();
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageProcess>, I>>(base?: I): EpisodePageProcess {
    return EpisodePageProcess.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageProcess>, I>>(object: I): EpisodePageProcess {
    const message = createBaseEpisodePageProcess();
    message.id = object.id ?? BigInt("0");
    message.status = object.status ?? 0;
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseEpisodePageProcessDetail(): EpisodePageProcessDetail {
  return { id: BigInt("0"), status: 0, name: "", pageProcessOutputDetails: undefined };
}

export const EpisodePageProcessDetail = {
  encode(message: EpisodePageProcessDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== BigInt("0")) {
      if (BigInt.asIntN(64, message.id) !== message.id) {
        throw new globalThis.Error("value provided for field message.id of type int64 too large");
      }
      writer.uint32(8).int64(message.id.toString());
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    if (message.name !== "") {
      writer.uint32(26).string(message.name);
    }
    if (message.pageProcessOutputDetails !== undefined) {
      PageProcessOutputDetail.encode(message.pageProcessOutputDetails, writer.uint32(34).fork()).ldelim();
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

          message.id = longToBigint(reader.int64() as Long);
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
        case 4:
          if (tag !== 34) {
            break;
          }

          message.pageProcessOutputDetails = PageProcessOutputDetail.decode(reader, reader.uint32());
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
      id: isSet(object.id) ? BigInt(object.id) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      pageProcessOutputDetails: isSet(object.pageProcessOutputDetails)
        ? PageProcessOutputDetail.fromJSON(object.pageProcessOutputDetails)
        : undefined,
    };
  },

  toJSON(message: EpisodePageProcessDetail): unknown {
    const obj: any = {};
    if (message.id !== BigInt("0")) {
      obj.id = message.id.toString();
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    if (message.pageProcessOutputDetails !== undefined) {
      obj.pageProcessOutputDetails = PageProcessOutputDetail.toJSON(message.pageProcessOutputDetails);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageProcessDetail>, I>>(base?: I): EpisodePageProcessDetail {
    return EpisodePageProcessDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageProcessDetail>, I>>(object: I): EpisodePageProcessDetail {
    const message = createBaseEpisodePageProcessDetail();
    message.id = object.id ?? BigInt("0");
    message.status = object.status ?? 0;
    message.name = object.name ?? "";
    message.pageProcessOutputDetails =
      (object.pageProcessOutputDetails !== undefined && object.pageProcessOutputDetails !== null)
        ? PageProcessOutputDetail.fromPartial(object.pageProcessOutputDetails)
        : undefined;
    return message;
  },
};

function createBaseEpisodeViewHistory(): EpisodeViewHistory {
  return { id: "", nickname: "", createTime: "" };
}

export const EpisodeViewHistory = {
  encode(message: EpisodeViewHistory, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== "") {
      writer.uint32(10).string(message.id);
    }
    if (message.nickname !== "") {
      writer.uint32(18).string(message.nickname);
    }
    if (message.createTime !== "") {
      writer.uint32(26).string(message.createTime);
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
          if (tag !== 10) {
            break;
          }

          message.id = reader.string();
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

  fromJSON(object: any): EpisodeViewHistory {
    return {
      id: isSet(object.id) ? globalThis.String(object.id) : "",
      nickname: isSet(object.nickname) ? globalThis.String(object.nickname) : "",
      createTime: isSet(object.createTime) ? globalThis.String(object.createTime) : "",
    };
  },

  toJSON(message: EpisodeViewHistory): unknown {
    const obj: any = {};
    if (message.id !== "") {
      obj.id = message.id;
    }
    if (message.nickname !== "") {
      obj.nickname = message.nickname;
    }
    if (message.createTime !== "") {
      obj.createTime = message.createTime;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodeViewHistory>, I>>(base?: I): EpisodeViewHistory {
    return EpisodeViewHistory.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodeViewHistory>, I>>(object: I): EpisodeViewHistory {
    const message = createBaseEpisodeViewHistory();
    message.id = object.id ?? "";
    message.nickname = object.nickname ?? "";
    message.createTime = object.createTime ?? "";
    return message;
  },
};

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
  return { episode: undefined, previousEpisodeId: undefined, nextEpisodeId: undefined };
}

export const GetEpisodeResponse = {
  encode(message: GetEpisodeResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episode !== undefined) {
      Episode.encode(message.episode, writer.uint32(10).fork()).ldelim();
    }
    if (message.previousEpisodeId !== undefined) {
      if (BigInt.asIntN(64, message.previousEpisodeId) !== message.previousEpisodeId) {
        throw new globalThis.Error("value provided for field message.previousEpisodeId of type int64 too large");
      }
      writer.uint32(16).int64(message.previousEpisodeId.toString());
    }
    if (message.nextEpisodeId !== undefined) {
      if (BigInt.asIntN(64, message.nextEpisodeId) !== message.nextEpisodeId) {
        throw new globalThis.Error("value provided for field message.nextEpisodeId of type int64 too large");
      }
      writer.uint32(24).int64(message.nextEpisodeId.toString());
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

          message.previousEpisodeId = longToBigint(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.nextEpisodeId = longToBigint(reader.int64() as Long);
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
      previousEpisodeId: isSet(object.previousEpisodeId) ? BigInt(object.previousEpisodeId) : undefined,
      nextEpisodeId: isSet(object.nextEpisodeId) ? BigInt(object.nextEpisodeId) : undefined,
    };
  },

  toJSON(message: GetEpisodeResponse): unknown {
    const obj: any = {};
    if (message.episode !== undefined) {
      obj.episode = Episode.toJSON(message.episode);
    }
    if (message.previousEpisodeId !== undefined) {
      obj.previousEpisodeId = message.previousEpisodeId.toString();
    }
    if (message.nextEpisodeId !== undefined) {
      obj.nextEpisodeId = message.nextEpisodeId.toString();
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
    return message;
  },
};

function createBaseCreateEpisodePageRequest(): CreateEpisodePageRequest {
  return { episodeId: BigInt("0") };
}

export const CreateEpisodePageRequest = {
  encode(message: CreateEpisodePageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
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

  fromJSON(object: any): CreateEpisodePageRequest {
    return { episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0") };
  },

  toJSON(message: CreateEpisodePageRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateEpisodePageRequest>, I>>(base?: I): CreateEpisodePageRequest {
    return CreateEpisodePageRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateEpisodePageRequest>, I>>(object: I): CreateEpisodePageRequest {
    const message = createBaseCreateEpisodePageRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
    return message;
  },
};

function createBaseDeleteEpisodePageRequest(): DeleteEpisodePageRequest {
  return { episodePageId: BigInt("0") };
}

export const DeleteEpisodePageRequest = {
  encode(message: DeleteEpisodePageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodePageId) !== message.episodePageId) {
        throw new globalThis.Error("value provided for field message.episodePageId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodePageId.toString());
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

          message.episodePageId = longToBigint(reader.int64() as Long);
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
    return { episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0") };
  },

  toJSON(message: DeleteEpisodePageRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteEpisodePageRequest>, I>>(base?: I): DeleteEpisodePageRequest {
    return DeleteEpisodePageRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteEpisodePageRequest>, I>>(object: I): DeleteEpisodePageRequest {
    const message = createBaseDeleteEpisodePageRequest();
    message.episodePageId = object.episodePageId ?? BigInt("0");
    return message;
  },
};

function createBaseUpdateEpisodePageRatingRequest(): UpdateEpisodePageRatingRequest {
  return { episodePageId: BigInt("0"), rating: 0 };
}

export const UpdateEpisodePageRatingRequest = {
  encode(message: UpdateEpisodePageRatingRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodePageId) !== message.episodePageId) {
        throw new globalThis.Error("value provided for field message.episodePageId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodePageId.toString());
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

          message.episodePageId = longToBigint(reader.int64() as Long);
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
      episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0"),
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : 0,
    };
  },

  toJSON(message: UpdateEpisodePageRatingRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
    }
    if (message.rating !== 0) {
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
    message.episodePageId = object.episodePageId ?? BigInt("0");
    message.rating = object.rating ?? 0;
    return message;
  },
};

function createBaseUpdateEpisodePageCutCountRequest(): UpdateEpisodePageCutCountRequest {
  return { episodePageId: BigInt("0"), cutCount: 0 };
}

export const UpdateEpisodePageCutCountRequest = {
  encode(message: UpdateEpisodePageCutCountRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodePageId) !== message.episodePageId) {
        throw new globalThis.Error("value provided for field message.episodePageId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodePageId.toString());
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

          message.episodePageId = longToBigint(reader.int64() as Long);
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
      episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0"),
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : 0,
    };
  },

  toJSON(message: UpdateEpisodePageCutCountRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
    }
    if (message.cutCount !== 0) {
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
    message.episodePageId = object.episodePageId ?? BigInt("0");
    message.cutCount = object.cutCount ?? 0;
    return message;
  },
};

function createBaseListViewHistoriesRequest(): ListViewHistoriesRequest {
  return { episodeId: BigInt("0"), skip: 0, limit: 0 };
}

export const ListViewHistoriesRequest = {
  encode(message: ListViewHistoriesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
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

          message.episodeId = longToBigint(reader.int64() as Long);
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
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
    };
  },

  toJSON(message: ListViewHistoriesRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    if (message.skip !== 0) {
      obj.skip = Math.round(message.skip);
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
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    return message;
  },
};

function createBaseListViewHistoriesResponse(): ListViewHistoriesResponse {
  return { episodeViewHistories: [] };
}

export const ListViewHistoriesResponse = {
  encode(message: ListViewHistoriesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    for (const v of message.episodeViewHistories) {
      EpisodeViewHistory.encode(v!, writer.uint32(10).fork()).ldelim();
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
      episodeViewHistories: globalThis.Array.isArray(object?.episodeViewHistories)
        ? object.episodeViewHistories.map((e: any) => EpisodeViewHistory.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListViewHistoriesResponse): unknown {
    const obj: any = {};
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
    message.episodeViewHistories = object.episodeViewHistories?.map((e) => EpisodeViewHistory.fromPartial(e)) || [];
    return message;
  },
};

function createBaseListEpisodePagesRequest(): ListEpisodePagesRequest {
  return { episodeId: BigInt("0") };
}

export const ListEpisodePagesRequest = {
  encode(message: ListEpisodePagesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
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

  fromJSON(object: any): ListEpisodePagesRequest {
    return { episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0") };
  },

  toJSON(message: ListEpisodePagesRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodePagesRequest>, I>>(base?: I): ListEpisodePagesRequest {
    return ListEpisodePagesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodePagesRequest>, I>>(object: I): ListEpisodePagesRequest {
    const message = createBaseListEpisodePagesRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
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
    if (message.totalEpisodeProcessCount !== 0) {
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

function createBaseBatchUpdateEpisodePageProcessRequest(): BatchUpdateEpisodePageProcessRequest {
  return { episodeId: BigInt("0"), episodeProcessId: BigInt("0"), status: 0 };
}

export const BatchUpdateEpisodePageProcessRequest = {
  encode(message: BatchUpdateEpisodePageProcessRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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

          message.episodeId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.episodeProcessId = longToBigint(reader.int64() as Long);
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
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
    };
  },

  toJSON(message: BatchUpdateEpisodePageProcessRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    if (message.episodeProcessId !== BigInt("0")) {
      obj.episodeProcessId = message.episodeProcessId.toString();
    }
    if (message.status !== 0) {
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
    message.episodeId = object.episodeId ?? BigInt("0");
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.status = object.status ?? 0;
    return message;
  },
};

export interface EpisodeService {
  /** 회차 정보 조회 */
  GetEpisode(request: GetEpisodeRequest): Promise<GetEpisodeResponse>;
  /** 페이지(컷) 생성 */
  CreateEpisodePage(request: CreateEpisodePageRequest): Promise<EpisodePage>;
  /** 회차 페이지 삭제 */
  DeleteEpisodePage(request: DeleteEpisodePageRequest): Promise<Empty>;
  /** 회차 페이지 순서 수정 */
  UpdateEpisodePageRating(request: UpdateEpisodePageRatingRequest): Promise<EpisodePage>;
  /** 회차 페이지 컷 개수 수정 */
  UpdateEpisodePageCutCount(request: UpdateEpisodePageCutCountRequest): Promise<EpisodePage>;
  /** 회차 전체 네비게이션 용 조회 */
  ListEpisodePages(request: ListEpisodePagesRequest): Promise<ListEpisodePagesResponse>;
  /** 회차 뷰 히스토리 조회 */
  ListViewHistories(request: ListViewHistoriesRequest): Promise<ListViewHistoriesResponse>;
  /** 회차-공정별 공정-아웃풋이 존재하는 페이지-공정 모두 수정 */
  BatchUpdateEpisodePageProcesses(request: BatchUpdateEpisodePageProcessRequest): Promise<Empty>;
}

export const EpisodeServiceServiceName = "webtoon_viewer.rpc.v1.EpisodeService";
export class EpisodeServiceClientImpl implements EpisodeService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || EpisodeServiceServiceName;
    this.rpc = rpc;
    this.GetEpisode = this.GetEpisode.bind(this);
    this.CreateEpisodePage = this.CreateEpisodePage.bind(this);
    this.DeleteEpisodePage = this.DeleteEpisodePage.bind(this);
    this.UpdateEpisodePageRating = this.UpdateEpisodePageRating.bind(this);
    this.UpdateEpisodePageCutCount = this.UpdateEpisodePageCutCount.bind(this);
    this.ListEpisodePages = this.ListEpisodePages.bind(this);
    this.ListViewHistories = this.ListViewHistories.bind(this);
    this.BatchUpdateEpisodePageProcesses = this.BatchUpdateEpisodePageProcesses.bind(this);
  }
  GetEpisode(request: GetEpisodeRequest): Promise<GetEpisodeResponse> {
    const data = GetEpisodeRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetEpisode", data);
    return promise.then((data) => GetEpisodeResponse.decode(_m0.Reader.create(data)));
  }

  CreateEpisodePage(request: CreateEpisodePageRequest): Promise<EpisodePage> {
    const data = CreateEpisodePageRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateEpisodePage", data);
    return promise.then((data) => EpisodePage.decode(_m0.Reader.create(data)));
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

  BatchUpdateEpisodePageProcesses(request: BatchUpdateEpisodePageProcessRequest): Promise<Empty> {
    const data = BatchUpdateEpisodePageProcessRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "BatchUpdateEpisodePageProcesses", data);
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
