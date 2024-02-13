/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import { Timestamp } from "../../../google/protobuf/timestamp";
import { Status, statusFromJSON, statusToJSON } from "./enum";
import Long = require("long");

export interface EpisodePageInformation {
  /** 회차 페이지 ID */
  episodePageId: bigint;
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
  pageProcess: PageProcess[];
}

export interface EpisodeProcess {
  /** 회차-공정 ID */
  episodeProcessId: bigint;
  /** 회차-공정 상태 */
  status: Status;
  /** 회차-공정 순서 */
  rating: bigint;
  /** 회차-공정 이름 */
  name: string;
}

export interface OutputReaction {
  /** 리액션 타입 */
  reaction: number;
  /** 타입의 리액션 수 */
  count: number;
}

export interface PageProcessOutput {
  /** 페이지-공정-아웃풋 ID */
  pageProcessOutputId: bigint;
  /** 페이지-공정-아웃풋 버전 */
  version: number;
  /** 페이지-공정-아웃풋 이미지 key & url */
  outputImage: string;
  /** 접근 회원의 리액션 여부 */
  reactioned?:
    | boolean
    | undefined;
  /** 해당 페이지-공정-아웃풋 리액션 목록 */
  reactions: OutputReaction[];
}

export interface PageProcess {
  /** 페이지-공정 ID */
  pageProcessId: bigint;
  /** 페이지-공정 상태 */
  status: Status;
  /** 페이지 공정 이름 */
  name: string;
  /** 최신 버전의 페이지-공정-아웃풋 목록 */
  outputs?: PageProcessOutput | undefined;
}

export interface ViewHistory {
  /** 뷰 히스토리 ID */
  viewHistoryId: string;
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
  episodeProcess: EpisodeProcess[];
  /** 이전 회차 ID */
  previousEpisodeId: bigint;
  /** 다음 회차 ID */
  nextEpisodeId: bigint;
}

export interface CreateEpisodePageRequest {
  /** 생성하는 episode_page의 회차 ID (파라미터) */
  episodeId: bigint;
}

export interface CreateEpisodePageResponse {
  /** 생성 된 episode_page의 ID */
  episodePageId: bigint;
}

export interface ListEpisodeProcessesRequest {
  /**
   * 공정 단위 조회를 위한 리스트
   * 대상 회차 ID (파라미터)
   */
  episodeId: bigint;
  /** 대상 회차-공정 ID (파라미터) */
  episodeProcessId: bigint;
}

export interface ListEpisodeProcessesResponse {
  /** 회차-공정 목록 */
  pageProcess: PageProcess[];
}

export interface ListViewHistoriesRequest {
  /** 뷰 히스토리 조회를 회차 ID (파라미터) */
  episodeId: bigint;
  /** 뷰 히스토리 조회를 시작 인덱스 (쿼리) */
  start: number;
  /** 뷰 히스토리 조회시 최대 조회 개수 (쿼리) */
  limit: number;
}

export interface ListViewHistoriesResponse {
  viewHistories: ViewHistory[];
}

export interface GetEpisodeInformationRequest {
  /** 회차 ID (파라미터) */
  episodeId: bigint;
}

export interface GetEpisodeInformationResponse {
  /** 전체 회차 공정 수 */
  totalEpisodeProcessCount: number;
  /** 에피소드 페이지 정보 */
  episodePageInformation: EpisodePageInformation[];
}

export interface UpdatePageProcessesByEpisodeProcessRequest {
  /** 회차 ID (파라미터) */
  episodeId: bigint;
  /** 회차 공정 ID (파라미터) */
  episodeProcessId: bigint;
  /** 상태 */
  status: Status;
}

export interface UpdatePageProcessesByEpisodeProcessResponse {
  /** 회차의 페이지-공정 */
  pageProcess: PageProcess[];
}

function createBaseEpisodePageInformation(): EpisodePageInformation {
  return {
    episodePageId: BigInt("0"),
    rating: BigInt("0"),
    status: 0,
    cutCount: 0,
    pendingEpisodeProcessCount: 0,
    completeEpisodeProcessCount: 0,
    pageProcess: [],
  };
}

export const EpisodePageInformation = {
  encode(message: EpisodePageInformation, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodePageId) !== message.episodePageId) {
        throw new globalThis.Error("value provided for field message.episodePageId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodePageId.toString());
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
    for (const v of message.pageProcess) {
      PageProcess.encode(v!, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): EpisodePageInformation {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseEpisodePageInformation();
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

          message.pageProcess.push(PageProcess.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): EpisodePageInformation {
    return {
      episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0"),
      rating: isSet(object.rating) ? BigInt(object.rating) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : 0,
      pendingEpisodeProcessCount: isSet(object.pendingEpisodeProcessCount)
        ? globalThis.Number(object.pendingEpisodeProcessCount)
        : 0,
      completeEpisodeProcessCount: isSet(object.completeEpisodeProcessCount)
        ? globalThis.Number(object.completeEpisodeProcessCount)
        : 0,
      pageProcess: globalThis.Array.isArray(object?.pageProcess)
        ? object.pageProcess.map((e: any) => PageProcess.fromJSON(e))
        : [],
    };
  },

  toJSON(message: EpisodePageInformation): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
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
    if (message.pageProcess?.length) {
      obj.pageProcess = message.pageProcess.map((e) => PageProcess.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<EpisodePageInformation>, I>>(base?: I): EpisodePageInformation {
    return EpisodePageInformation.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodePageInformation>, I>>(object: I): EpisodePageInformation {
    const message = createBaseEpisodePageInformation();
    message.episodePageId = object.episodePageId ?? BigInt("0");
    message.rating = object.rating ?? BigInt("0");
    message.status = object.status ?? 0;
    message.cutCount = object.cutCount ?? 0;
    message.pendingEpisodeProcessCount = object.pendingEpisodeProcessCount ?? 0;
    message.completeEpisodeProcessCount = object.completeEpisodeProcessCount ?? 0;
    message.pageProcess = object.pageProcess?.map((e) => PageProcess.fromPartial(e)) || [];
    return message;
  },
};

function createBaseEpisodeProcess(): EpisodeProcess {
  return { episodeProcessId: BigInt("0"), status: 0, rating: BigInt("0"), name: "" };
}

export const EpisodeProcess = {
  encode(message: EpisodeProcess, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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

  fromJSON(object: any): EpisodeProcess {
    return {
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      rating: isSet(object.rating) ? BigInt(object.rating) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: EpisodeProcess): unknown {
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

  create<I extends Exact<DeepPartial<EpisodeProcess>, I>>(base?: I): EpisodeProcess {
    return EpisodeProcess.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<EpisodeProcess>, I>>(object: I): EpisodeProcess {
    const message = createBaseEpisodeProcess();
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.status = object.status ?? 0;
    message.rating = object.rating ?? BigInt("0");
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseOutputReaction(): OutputReaction {
  return { reaction: 0, count: 0 };
}

export const OutputReaction = {
  encode(message: OutputReaction, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.reaction !== 0) {
      writer.uint32(8).int32(message.reaction);
    }
    if (message.count !== 0) {
      writer.uint32(16).int32(message.count);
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

          message.reaction = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.count = reader.int32();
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
      reaction: isSet(object.reaction) ? globalThis.Number(object.reaction) : 0,
      count: isSet(object.count) ? globalThis.Number(object.count) : 0,
    };
  },

  toJSON(message: OutputReaction): unknown {
    const obj: any = {};
    if (message.reaction !== 0) {
      obj.reaction = Math.round(message.reaction);
    }
    if (message.count !== 0) {
      obj.count = Math.round(message.count);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<OutputReaction>, I>>(base?: I): OutputReaction {
    return OutputReaction.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<OutputReaction>, I>>(object: I): OutputReaction {
    const message = createBaseOutputReaction();
    message.reaction = object.reaction ?? 0;
    message.count = object.count ?? 0;
    return message;
  },
};

function createBasePageProcessOutput(): PageProcessOutput {
  return { pageProcessOutputId: BigInt("0"), version: 0, outputImage: "", reactioned: undefined, reactions: [] };
}

export const PageProcessOutput = {
  encode(message: PageProcessOutput, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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
    if (message.reactioned !== undefined) {
      writer.uint32(32).bool(message.reactioned);
    }
    for (const v of message.reactions) {
      OutputReaction.encode(v!, writer.uint32(42).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PageProcessOutput {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePageProcessOutput();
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
          if (tag !== 32) {
            break;
          }

          message.reactioned = reader.bool();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.reactions.push(OutputReaction.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PageProcessOutput {
    return {
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? BigInt(object.pageProcessOutputId) : BigInt("0"),
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
      outputImage: isSet(object.outputImage) ? globalThis.String(object.outputImage) : "",
      reactioned: isSet(object.reactioned) ? globalThis.Boolean(object.reactioned) : undefined,
      reactions: globalThis.Array.isArray(object?.reactions)
        ? object.reactions.map((e: any) => OutputReaction.fromJSON(e))
        : [],
    };
  },

  toJSON(message: PageProcessOutput): unknown {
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
    if (message.reactioned !== undefined) {
      obj.reactioned = message.reactioned;
    }
    if (message.reactions?.length) {
      obj.reactions = message.reactions.map((e) => OutputReaction.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PageProcessOutput>, I>>(base?: I): PageProcessOutput {
    return PageProcessOutput.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PageProcessOutput>, I>>(object: I): PageProcessOutput {
    const message = createBasePageProcessOutput();
    message.pageProcessOutputId = object.pageProcessOutputId ?? BigInt("0");
    message.version = object.version ?? 0;
    message.outputImage = object.outputImage ?? "";
    message.reactioned = object.reactioned ?? undefined;
    message.reactions = object.reactions?.map((e) => OutputReaction.fromPartial(e)) || [];
    return message;
  },
};

function createBasePageProcess(): PageProcess {
  return { pageProcessId: BigInt("0"), status: 0, name: "", outputs: undefined };
}

export const PageProcess = {
  encode(message: PageProcess, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.pageProcessId) !== message.pageProcessId) {
        throw new globalThis.Error("value provided for field message.pageProcessId of type int64 too large");
      }
      writer.uint32(8).int64(message.pageProcessId.toString());
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    if (message.name !== "") {
      writer.uint32(26).string(message.name);
    }
    if (message.outputs !== undefined) {
      PageProcessOutput.encode(message.outputs, writer.uint32(34).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PageProcess {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePageProcess();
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

          message.name = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.outputs = PageProcessOutput.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PageProcess {
    return {
      pageProcessId: isSet(object.pageProcessId) ? BigInt(object.pageProcessId) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      outputs: isSet(object.outputs) ? PageProcessOutput.fromJSON(object.outputs) : undefined,
    };
  },

  toJSON(message: PageProcess): unknown {
    const obj: any = {};
    if (message.pageProcessId !== BigInt("0")) {
      obj.pageProcessId = message.pageProcessId.toString();
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    if (message.outputs !== undefined) {
      obj.outputs = PageProcessOutput.toJSON(message.outputs);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PageProcess>, I>>(base?: I): PageProcess {
    return PageProcess.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PageProcess>, I>>(object: I): PageProcess {
    const message = createBasePageProcess();
    message.pageProcessId = object.pageProcessId ?? BigInt("0");
    message.status = object.status ?? 0;
    message.name = object.name ?? "";
    message.outputs = (object.outputs !== undefined && object.outputs !== null)
      ? PageProcessOutput.fromPartial(object.outputs)
      : undefined;
    return message;
  },
};

function createBaseViewHistory(): ViewHistory {
  return { viewHistoryId: "", nickname: "", createTime: "" };
}

export const ViewHistory = {
  encode(message: ViewHistory, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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

  decode(input: _m0.Reader | Uint8Array, length?: number): ViewHistory {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseViewHistory();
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

  fromJSON(object: any): ViewHistory {
    return {
      viewHistoryId: isSet(object.viewHistoryId) ? globalThis.String(object.viewHistoryId) : "",
      nickname: isSet(object.nickname) ? globalThis.String(object.nickname) : "",
      createTime: isSet(object.createTime) ? globalThis.String(object.createTime) : "",
    };
  },

  toJSON(message: ViewHistory): unknown {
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

  create<I extends Exact<DeepPartial<ViewHistory>, I>>(base?: I): ViewHistory {
    return ViewHistory.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ViewHistory>, I>>(object: I): ViewHistory {
    const message = createBaseViewHistory();
    message.viewHistoryId = object.viewHistoryId ?? "";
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
  return {
    episodeId: BigInt("0"),
    name: "",
    status: 0,
    completeTime: undefined,
    episodeProcess: [],
    previousEpisodeId: BigInt("0"),
    nextEpisodeId: BigInt("0"),
  };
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
    for (const v of message.episodeProcess) {
      EpisodeProcess.encode(v!, writer.uint32(42).fork()).ldelim();
    }
    if (message.previousEpisodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.previousEpisodeId) !== message.previousEpisodeId) {
        throw new globalThis.Error("value provided for field message.previousEpisodeId of type int64 too large");
      }
      writer.uint32(48).int64(message.previousEpisodeId.toString());
    }
    if (message.nextEpisodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.nextEpisodeId) !== message.nextEpisodeId) {
        throw new globalThis.Error("value provided for field message.nextEpisodeId of type int64 too large");
      }
      writer.uint32(56).int64(message.nextEpisodeId.toString());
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

          message.episodeProcess.push(EpisodeProcess.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }

          message.previousEpisodeId = longToBigint(reader.int64() as Long);
          continue;
        case 7:
          if (tag !== 56) {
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
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      completeTime: isSet(object.completeTime) ? fromJsonTimestamp(object.completeTime) : undefined,
      episodeProcess: globalThis.Array.isArray(object?.episodeProcess)
        ? object.episodeProcess.map((e: any) => EpisodeProcess.fromJSON(e))
        : [],
      previousEpisodeId: isSet(object.previousEpisodeId) ? BigInt(object.previousEpisodeId) : BigInt("0"),
      nextEpisodeId: isSet(object.nextEpisodeId) ? BigInt(object.nextEpisodeId) : BigInt("0"),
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
    if (message.episodeProcess?.length) {
      obj.episodeProcess = message.episodeProcess.map((e) => EpisodeProcess.toJSON(e));
    }
    if (message.previousEpisodeId !== BigInt("0")) {
      obj.previousEpisodeId = message.previousEpisodeId.toString();
    }
    if (message.nextEpisodeId !== BigInt("0")) {
      obj.nextEpisodeId = message.nextEpisodeId.toString();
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
    message.episodeProcess = object.episodeProcess?.map((e) => EpisodeProcess.fromPartial(e)) || [];
    message.previousEpisodeId = object.previousEpisodeId ?? BigInt("0");
    message.nextEpisodeId = object.nextEpisodeId ?? BigInt("0");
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

function createBaseCreateEpisodePageResponse(): CreateEpisodePageResponse {
  return { episodePageId: BigInt("0") };
}

export const CreateEpisodePageResponse = {
  encode(message: CreateEpisodePageResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodePageId) !== message.episodePageId) {
        throw new globalThis.Error("value provided for field message.episodePageId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodePageId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateEpisodePageResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateEpisodePageResponse();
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

  fromJSON(object: any): CreateEpisodePageResponse {
    return { episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0") };
  },

  toJSON(message: CreateEpisodePageResponse): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateEpisodePageResponse>, I>>(base?: I): CreateEpisodePageResponse {
    return CreateEpisodePageResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateEpisodePageResponse>, I>>(object: I): CreateEpisodePageResponse {
    const message = createBaseCreateEpisodePageResponse();
    message.episodePageId = object.episodePageId ?? BigInt("0");
    return message;
  },
};

function createBaseListEpisodeProcessesRequest(): ListEpisodeProcessesRequest {
  return { episodeId: BigInt("0"), episodeProcessId: BigInt("0") };
}

export const ListEpisodeProcessesRequest = {
  encode(message: ListEpisodeProcessesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodeProcessesRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodeProcessesRequest();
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

  fromJSON(object: any): ListEpisodeProcessesRequest {
    return {
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
    };
  },

  toJSON(message: ListEpisodeProcessesRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    if (message.episodeProcessId !== BigInt("0")) {
      obj.episodeProcessId = message.episodeProcessId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodeProcessesRequest>, I>>(base?: I): ListEpisodeProcessesRequest {
    return ListEpisodeProcessesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodeProcessesRequest>, I>>(object: I): ListEpisodeProcessesRequest {
    const message = createBaseListEpisodeProcessesRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    return message;
  },
};

function createBaseListEpisodeProcessesResponse(): ListEpisodeProcessesResponse {
  return { pageProcess: [] };
}

export const ListEpisodeProcessesResponse = {
  encode(message: ListEpisodeProcessesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    for (const v of message.pageProcess) {
      PageProcess.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodeProcessesResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodeProcessesResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.pageProcess.push(PageProcess.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListEpisodeProcessesResponse {
    return {
      pageProcess: globalThis.Array.isArray(object?.pageProcess)
        ? object.pageProcess.map((e: any) => PageProcess.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListEpisodeProcessesResponse): unknown {
    const obj: any = {};
    if (message.pageProcess?.length) {
      obj.pageProcess = message.pageProcess.map((e) => PageProcess.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodeProcessesResponse>, I>>(base?: I): ListEpisodeProcessesResponse {
    return ListEpisodeProcessesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodeProcessesResponse>, I>>(object: I): ListEpisodeProcessesResponse {
    const message = createBaseListEpisodeProcessesResponse();
    message.pageProcess = object.pageProcess?.map((e) => PageProcess.fromPartial(e)) || [];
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
      ViewHistory.encode(v!, writer.uint32(10).fork()).ldelim();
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

          message.viewHistories.push(ViewHistory.decode(reader, reader.uint32()));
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
        ? object.viewHistories.map((e: any) => ViewHistory.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListViewHistoriesResponse): unknown {
    const obj: any = {};
    if (message.viewHistories?.length) {
      obj.viewHistories = message.viewHistories.map((e) => ViewHistory.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListViewHistoriesResponse>, I>>(base?: I): ListViewHistoriesResponse {
    return ListViewHistoriesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListViewHistoriesResponse>, I>>(object: I): ListViewHistoriesResponse {
    const message = createBaseListViewHistoriesResponse();
    message.viewHistories = object.viewHistories?.map((e) => ViewHistory.fromPartial(e)) || [];
    return message;
  },
};

function createBaseGetEpisodeInformationRequest(): GetEpisodeInformationRequest {
  return { episodeId: BigInt("0") };
}

export const GetEpisodeInformationRequest = {
  encode(message: GetEpisodeInformationRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeId) !== message.episodeId) {
        throw new globalThis.Error("value provided for field message.episodeId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetEpisodeInformationRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetEpisodeInformationRequest();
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

  fromJSON(object: any): GetEpisodeInformationRequest {
    return { episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0") };
  },

  toJSON(message: GetEpisodeInformationRequest): unknown {
    const obj: any = {};
    if (message.episodeId !== BigInt("0")) {
      obj.episodeId = message.episodeId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodeInformationRequest>, I>>(base?: I): GetEpisodeInformationRequest {
    return GetEpisodeInformationRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodeInformationRequest>, I>>(object: I): GetEpisodeInformationRequest {
    const message = createBaseGetEpisodeInformationRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
    return message;
  },
};

function createBaseGetEpisodeInformationResponse(): GetEpisodeInformationResponse {
  return { totalEpisodeProcessCount: 0, episodePageInformation: [] };
}

export const GetEpisodeInformationResponse = {
  encode(message: GetEpisodeInformationResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalEpisodeProcessCount !== 0) {
      writer.uint32(8).int32(message.totalEpisodeProcessCount);
    }
    for (const v of message.episodePageInformation) {
      EpisodePageInformation.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetEpisodeInformationResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetEpisodeInformationResponse();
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

          message.episodePageInformation.push(EpisodePageInformation.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetEpisodeInformationResponse {
    return {
      totalEpisodeProcessCount: isSet(object.totalEpisodeProcessCount)
        ? globalThis.Number(object.totalEpisodeProcessCount)
        : 0,
      episodePageInformation: globalThis.Array.isArray(object?.episodePageInformation)
        ? object.episodePageInformation.map((e: any) => EpisodePageInformation.fromJSON(e))
        : [],
    };
  },

  toJSON(message: GetEpisodeInformationResponse): unknown {
    const obj: any = {};
    if (message.totalEpisodeProcessCount !== 0) {
      obj.totalEpisodeProcessCount = Math.round(message.totalEpisodeProcessCount);
    }
    if (message.episodePageInformation?.length) {
      obj.episodePageInformation = message.episodePageInformation.map((e) => EpisodePageInformation.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodeInformationResponse>, I>>(base?: I): GetEpisodeInformationResponse {
    return GetEpisodeInformationResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodeInformationResponse>, I>>(
    object: I,
  ): GetEpisodeInformationResponse {
    const message = createBaseGetEpisodeInformationResponse();
    message.totalEpisodeProcessCount = object.totalEpisodeProcessCount ?? 0;
    message.episodePageInformation = object.episodePageInformation?.map((e) => EpisodePageInformation.fromPartial(e)) ||
      [];
    return message;
  },
};

function createBaseUpdatePageProcessesByEpisodeProcessRequest(): UpdatePageProcessesByEpisodeProcessRequest {
  return { episodeId: BigInt("0"), episodeProcessId: BigInt("0"), status: 0 };
}

export const UpdatePageProcessesByEpisodeProcessRequest = {
  encode(message: UpdatePageProcessesByEpisodeProcessRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdatePageProcessesByEpisodeProcessRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdatePageProcessesByEpisodeProcessRequest();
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

  fromJSON(object: any): UpdatePageProcessesByEpisodeProcessRequest {
    return {
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
    };
  },

  toJSON(message: UpdatePageProcessesByEpisodeProcessRequest): unknown {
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

  create<I extends Exact<DeepPartial<UpdatePageProcessesByEpisodeProcessRequest>, I>>(
    base?: I,
  ): UpdatePageProcessesByEpisodeProcessRequest {
    return UpdatePageProcessesByEpisodeProcessRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdatePageProcessesByEpisodeProcessRequest>, I>>(
    object: I,
  ): UpdatePageProcessesByEpisodeProcessRequest {
    const message = createBaseUpdatePageProcessesByEpisodeProcessRequest();
    message.episodeId = object.episodeId ?? BigInt("0");
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.status = object.status ?? 0;
    return message;
  },
};

function createBaseUpdatePageProcessesByEpisodeProcessResponse(): UpdatePageProcessesByEpisodeProcessResponse {
  return { pageProcess: [] };
}

export const UpdatePageProcessesByEpisodeProcessResponse = {
  encode(message: UpdatePageProcessesByEpisodeProcessResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    for (const v of message.pageProcess) {
      PageProcess.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdatePageProcessesByEpisodeProcessResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdatePageProcessesByEpisodeProcessResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.pageProcess.push(PageProcess.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): UpdatePageProcessesByEpisodeProcessResponse {
    return {
      pageProcess: globalThis.Array.isArray(object?.pageProcess)
        ? object.pageProcess.map((e: any) => PageProcess.fromJSON(e))
        : [],
    };
  },

  toJSON(message: UpdatePageProcessesByEpisodeProcessResponse): unknown {
    const obj: any = {};
    if (message.pageProcess?.length) {
      obj.pageProcess = message.pageProcess.map((e) => PageProcess.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdatePageProcessesByEpisodeProcessResponse>, I>>(
    base?: I,
  ): UpdatePageProcessesByEpisodeProcessResponse {
    return UpdatePageProcessesByEpisodeProcessResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdatePageProcessesByEpisodeProcessResponse>, I>>(
    object: I,
  ): UpdatePageProcessesByEpisodeProcessResponse {
    const message = createBaseUpdatePageProcessesByEpisodeProcessResponse();
    message.pageProcess = object.pageProcess?.map((e) => PageProcess.fromPartial(e)) || [];
    return message;
  },
};

export interface EpisodeService {
  /** 회차 정보 조회 */
  GetEpisode(request: GetEpisodeRequest): Promise<GetEpisodeResponse>;
  /** 페이지(컷) 생성 */
  CreateEpisodePage(request: CreateEpisodePageRequest): Promise<CreateEpisodePageResponse>;
  /** 공정 기준 전체 조회 */
  ListEpisodeProcesses(request: ListEpisodeProcessesRequest): Promise<ListEpisodeProcessesResponse>;
  /** 회차 뷰 히스토리 조회 */
  ListViewHistories(request: ListViewHistoriesRequest): Promise<ListViewHistoriesResponse>;
  /** 회차 전체 네비게이션 용 조회 */
  GetEpisodeInformation(request: GetEpisodeInformationRequest): Promise<GetEpisodeInformationResponse>;
  /** 회차-공정별 공정-아웃풋이 존재하는 페이지-공정 모두 수정 */
  UpdatePageProcessesByEpisodeProcess(
    request: UpdatePageProcessesByEpisodeProcessRequest,
  ): Promise<UpdatePageProcessesByEpisodeProcessResponse>;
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
    this.ListEpisodeProcesses = this.ListEpisodeProcesses.bind(this);
    this.ListViewHistories = this.ListViewHistories.bind(this);
    this.GetEpisodeInformation = this.GetEpisodeInformation.bind(this);
    this.UpdatePageProcessesByEpisodeProcess = this.UpdatePageProcessesByEpisodeProcess.bind(this);
  }
  GetEpisode(request: GetEpisodeRequest): Promise<GetEpisodeResponse> {
    const data = GetEpisodeRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetEpisode", data);
    return promise.then((data) => GetEpisodeResponse.decode(_m0.Reader.create(data)));
  }

  CreateEpisodePage(request: CreateEpisodePageRequest): Promise<CreateEpisodePageResponse> {
    const data = CreateEpisodePageRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateEpisodePage", data);
    return promise.then((data) => CreateEpisodePageResponse.decode(_m0.Reader.create(data)));
  }

  ListEpisodeProcesses(request: ListEpisodeProcessesRequest): Promise<ListEpisodeProcessesResponse> {
    const data = ListEpisodeProcessesRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListEpisodeProcesses", data);
    return promise.then((data) => ListEpisodeProcessesResponse.decode(_m0.Reader.create(data)));
  }

  ListViewHistories(request: ListViewHistoriesRequest): Promise<ListViewHistoriesResponse> {
    const data = ListViewHistoriesRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListViewHistories", data);
    return promise.then((data) => ListViewHistoriesResponse.decode(_m0.Reader.create(data)));
  }

  GetEpisodeInformation(request: GetEpisodeInformationRequest): Promise<GetEpisodeInformationResponse> {
    const data = GetEpisodeInformationRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetEpisodeInformation", data);
    return promise.then((data) => GetEpisodeInformationResponse.decode(_m0.Reader.create(data)));
  }

  UpdatePageProcessesByEpisodeProcess(
    request: UpdatePageProcessesByEpisodeProcessRequest,
  ): Promise<UpdatePageProcessesByEpisodeProcessResponse> {
    const data = UpdatePageProcessesByEpisodeProcessRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdatePageProcessesByEpisodeProcess", data);
    return promise.then((data) => UpdatePageProcessesByEpisodeProcessResponse.decode(_m0.Reader.create(data)));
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
