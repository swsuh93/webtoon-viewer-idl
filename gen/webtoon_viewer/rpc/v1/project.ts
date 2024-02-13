/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import { Status, statusFromJSON, statusToJSON } from "./enum";
import Long = require("long");

export interface Project {
  /** 프로젝트 id */
  projectId: bigint;
  /** 프로젝트 약어 */
  abbreviation: string;
  /** 프로젝트 썸네일 */
  thumbnail: string;
}

export interface ProejctProcess {
  /** 공정 이름 */
  name: string;
  /** 완료된 공정 개수 */
  completeCount: number;
}

export interface Episode {
  /** 회차 id */
  episodeId: bigint;
  /** 회차 명 */
  name: string;
  /** 회차 진행 상황 */
  status: Status;
  /** 회차 총 페이지 수 */
  totalPageCount: number;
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

export interface GetProjectRequest {
  /** 프로젝트 ID (파라미터) */
  projectId: bigint;
}

export interface GetProjectResponse {
  /** 프로젝트 ID */
  projectId: bigint;
  /** 프로젝트 이름 */
  name: string;
  /** 프로젝트 약어 */
  abbreviation: string;
  /** 프로젝트 썸네일 */
  thumbnail: string;
  /** 프로젝트에 등록 된 회차 수 */
  totalEpisodeCount: number;
  /** 프로젝트에 등록 된 공정 별 진행 상황(완료) */
  projectProcesses: ProejctProcess[];
}

export interface ListProjectsRequest {
  /** 프로젝트 리스트 호출시 시작 인덱스 (쿼리) */
  skip: number;
  /** 한번에 요청하는 프로젝트 최대 개수 (쿼리) */
  limit: number;
}

export interface ListProjectsResponse {
  /** 프로젝트 배열 */
  projects: Project[];
}

/**
 * Thumbnail(이미지)의 경우 multi/form-data를 통해 전송
 * 아래의 형태로 전송 됩니다.
 */
export interface CreateProjectRequest {
  /**
   * image: img.png,
   * data: {
   * name: "프로젝트 이름",
   * abbreviation: "프로젝트 약어"
   * }
   */
  image: Uint8Array;
  /** 프로젝트 이름 */
  name: string;
  /** 프로젝트 약어 */
  abbreviation: string;
}

export interface CreateProjectResponse {
  /** 프로젝트 ID */
  projectId: bigint;
  /** 프로젝트 이름 */
  name: string;
  /** 프로젝트 약어 */
  abbreviation: string;
  /** 프로젝트 썸네일 */
  thumbnail: string;
}

export interface CreateEpisodeRequest {
  /** 프로젝트 ID (파라미터) */
  projectId: bigint;
  /** 회차 이름 */
  name: string;
}

export interface CreateEpisodeResponse {
  /** 회차 ID */
  episodeId: bigint;
  /** 회차 이름 */
  name: string;
  /** 회차 상태 (default : STATUS_PENDING(0)) */
  status: Status;
  /**
   * 회차 등록자 닉네임
   * TODO: 등록자 정보를 노출하지 않은 경우 제거
   */
  nickname: string;
}

export interface ListEpisodesRequest {
  /** 프로젝트 ID (파라미터) */
  projectId: bigint;
  /** 회차 리스트 호출시 시작 인덱스 (쿼리) */
  skip: number;
  /** 한번에 요청하는 에피소디 최대 개수 (쿼리) */
  limit: number;
}

export interface ListEpisodesResponse {
  /**
   * 페이지네이션을 위한 총 회차 개수
   * TODO: 인피니티 스크롤로 진행하는 경우 해당 정보 필요 없음
   */
  totalCount: number;
  episodes: Episode[];
}

function createBaseProject(): Project {
  return { projectId: BigInt("0"), abbreviation: "", thumbnail: "" };
}

export const Project = {
  encode(message: Project, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.projectId) !== message.projectId) {
        throw new globalThis.Error("value provided for field message.projectId of type int64 too large");
      }
      writer.uint32(8).int64(message.projectId.toString());
    }
    if (message.abbreviation !== "") {
      writer.uint32(18).string(message.abbreviation);
    }
    if (message.thumbnail !== "") {
      writer.uint32(26).string(message.thumbnail);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): Project {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseProject();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.projectId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.abbreviation = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.thumbnail = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): Project {
    return {
      projectId: isSet(object.projectId) ? BigInt(object.projectId) : BigInt("0"),
      abbreviation: isSet(object.abbreviation) ? globalThis.String(object.abbreviation) : "",
      thumbnail: isSet(object.thumbnail) ? globalThis.String(object.thumbnail) : "",
    };
  },

  toJSON(message: Project): unknown {
    const obj: any = {};
    if (message.projectId !== BigInt("0")) {
      obj.projectId = message.projectId.toString();
    }
    if (message.abbreviation !== "") {
      obj.abbreviation = message.abbreviation;
    }
    if (message.thumbnail !== "") {
      obj.thumbnail = message.thumbnail;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<Project>, I>>(base?: I): Project {
    return Project.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<Project>, I>>(object: I): Project {
    const message = createBaseProject();
    message.projectId = object.projectId ?? BigInt("0");
    message.abbreviation = object.abbreviation ?? "";
    message.thumbnail = object.thumbnail ?? "";
    return message;
  },
};

function createBaseProejctProcess(): ProejctProcess {
  return { name: "", completeCount: 0 };
}

export const ProejctProcess = {
  encode(message: ProejctProcess, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.name !== "") {
      writer.uint32(10).string(message.name);
    }
    if (message.completeCount !== 0) {
      writer.uint32(16).int32(message.completeCount);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ProejctProcess {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseProejctProcess();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.name = reader.string();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.completeCount = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ProejctProcess {
    return {
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      completeCount: isSet(object.completeCount) ? globalThis.Number(object.completeCount) : 0,
    };
  },

  toJSON(message: ProejctProcess): unknown {
    const obj: any = {};
    if (message.name !== "") {
      obj.name = message.name;
    }
    if (message.completeCount !== 0) {
      obj.completeCount = Math.round(message.completeCount);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ProejctProcess>, I>>(base?: I): ProejctProcess {
    return ProejctProcess.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ProejctProcess>, I>>(object: I): ProejctProcess {
    const message = createBaseProejctProcess();
    message.name = object.name ?? "";
    message.completeCount = object.completeCount ?? 0;
    return message;
  },
};

function createBaseEpisode(): Episode {
  return { episodeId: BigInt("0"), name: "", status: 0, totalPageCount: 0, episodeProcesses: [] };
}

export const Episode = {
  encode(message: Episode, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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
    if (message.totalPageCount !== 0) {
      writer.uint32(32).int32(message.totalPageCount);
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
          if (tag !== 32) {
            break;
          }

          message.totalPageCount = reader.int32();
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
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      totalPageCount: isSet(object.totalPageCount) ? globalThis.Number(object.totalPageCount) : 0,
      episodeProcesses: globalThis.Array.isArray(object?.episodeProcesses)
        ? object.episodeProcesses.map((e: any) => EpisodeProcessStatus.fromJSON(e))
        : [],
    };
  },

  toJSON(message: Episode): unknown {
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
    if (message.totalPageCount !== 0) {
      obj.totalPageCount = Math.round(message.totalPageCount);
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
    message.episodeId = object.episodeId ?? BigInt("0");
    message.name = object.name ?? "";
    message.status = object.status ?? 0;
    message.totalPageCount = object.totalPageCount ?? 0;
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

function createBaseGetProjectRequest(): GetProjectRequest {
  return { projectId: BigInt("0") };
}

export const GetProjectRequest = {
  encode(message: GetProjectRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.projectId) !== message.projectId) {
        throw new globalThis.Error("value provided for field message.projectId of type int64 too large");
      }
      writer.uint32(8).int64(message.projectId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetProjectRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetProjectRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.projectId = longToBigint(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetProjectRequest {
    return { projectId: isSet(object.projectId) ? BigInt(object.projectId) : BigInt("0") };
  },

  toJSON(message: GetProjectRequest): unknown {
    const obj: any = {};
    if (message.projectId !== BigInt("0")) {
      obj.projectId = message.projectId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetProjectRequest>, I>>(base?: I): GetProjectRequest {
    return GetProjectRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetProjectRequest>, I>>(object: I): GetProjectRequest {
    const message = createBaseGetProjectRequest();
    message.projectId = object.projectId ?? BigInt("0");
    return message;
  },
};

function createBaseGetProjectResponse(): GetProjectResponse {
  return {
    projectId: BigInt("0"),
    name: "",
    abbreviation: "",
    thumbnail: "",
    totalEpisodeCount: 0,
    projectProcesses: [],
  };
}

export const GetProjectResponse = {
  encode(message: GetProjectResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.projectId) !== message.projectId) {
        throw new globalThis.Error("value provided for field message.projectId of type int64 too large");
      }
      writer.uint32(8).int64(message.projectId.toString());
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.abbreviation !== "") {
      writer.uint32(26).string(message.abbreviation);
    }
    if (message.thumbnail !== "") {
      writer.uint32(34).string(message.thumbnail);
    }
    if (message.totalEpisodeCount !== 0) {
      writer.uint32(40).int32(message.totalEpisodeCount);
    }
    for (const v of message.projectProcesses) {
      ProejctProcess.encode(v!, writer.uint32(50).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetProjectResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetProjectResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.projectId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.abbreviation = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.thumbnail = reader.string();
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }

          message.totalEpisodeCount = reader.int32();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.projectProcesses.push(ProejctProcess.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetProjectResponse {
    return {
      projectId: isSet(object.projectId) ? BigInt(object.projectId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      abbreviation: isSet(object.abbreviation) ? globalThis.String(object.abbreviation) : "",
      thumbnail: isSet(object.thumbnail) ? globalThis.String(object.thumbnail) : "",
      totalEpisodeCount: isSet(object.totalEpisodeCount) ? globalThis.Number(object.totalEpisodeCount) : 0,
      projectProcesses: globalThis.Array.isArray(object?.projectProcesses)
        ? object.projectProcesses.map((e: any) => ProejctProcess.fromJSON(e))
        : [],
    };
  },

  toJSON(message: GetProjectResponse): unknown {
    const obj: any = {};
    if (message.projectId !== BigInt("0")) {
      obj.projectId = message.projectId.toString();
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    if (message.abbreviation !== "") {
      obj.abbreviation = message.abbreviation;
    }
    if (message.thumbnail !== "") {
      obj.thumbnail = message.thumbnail;
    }
    if (message.totalEpisodeCount !== 0) {
      obj.totalEpisodeCount = Math.round(message.totalEpisodeCount);
    }
    if (message.projectProcesses?.length) {
      obj.projectProcesses = message.projectProcesses.map((e) => ProejctProcess.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetProjectResponse>, I>>(base?: I): GetProjectResponse {
    return GetProjectResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetProjectResponse>, I>>(object: I): GetProjectResponse {
    const message = createBaseGetProjectResponse();
    message.projectId = object.projectId ?? BigInt("0");
    message.name = object.name ?? "";
    message.abbreviation = object.abbreviation ?? "";
    message.thumbnail = object.thumbnail ?? "";
    message.totalEpisodeCount = object.totalEpisodeCount ?? 0;
    message.projectProcesses = object.projectProcesses?.map((e) => ProejctProcess.fromPartial(e)) || [];
    return message;
  },
};

function createBaseListProjectsRequest(): ListProjectsRequest {
  return { skip: 0, limit: 0 };
}

export const ListProjectsRequest = {
  encode(message: ListProjectsRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.skip !== 0) {
      writer.uint32(8).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(16).int32(message.limit);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListProjectsRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListProjectsRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.skip = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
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

  fromJSON(object: any): ListProjectsRequest {
    return {
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
    };
  },

  toJSON(message: ListProjectsRequest): unknown {
    const obj: any = {};
    if (message.skip !== 0) {
      obj.skip = Math.round(message.skip);
    }
    if (message.limit !== 0) {
      obj.limit = Math.round(message.limit);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListProjectsRequest>, I>>(base?: I): ListProjectsRequest {
    return ListProjectsRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListProjectsRequest>, I>>(object: I): ListProjectsRequest {
    const message = createBaseListProjectsRequest();
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    return message;
  },
};

function createBaseListProjectsResponse(): ListProjectsResponse {
  return { projects: [] };
}

export const ListProjectsResponse = {
  encode(message: ListProjectsResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    for (const v of message.projects) {
      Project.encode(v!, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListProjectsResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListProjectsResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.projects.push(Project.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListProjectsResponse {
    return {
      projects: globalThis.Array.isArray(object?.projects) ? object.projects.map((e: any) => Project.fromJSON(e)) : [],
    };
  },

  toJSON(message: ListProjectsResponse): unknown {
    const obj: any = {};
    if (message.projects?.length) {
      obj.projects = message.projects.map((e) => Project.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListProjectsResponse>, I>>(base?: I): ListProjectsResponse {
    return ListProjectsResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListProjectsResponse>, I>>(object: I): ListProjectsResponse {
    const message = createBaseListProjectsResponse();
    message.projects = object.projects?.map((e) => Project.fromPartial(e)) || [];
    return message;
  },
};

function createBaseCreateProjectRequest(): CreateProjectRequest {
  return { image: new Uint8Array(0), name: "", abbreviation: "" };
}

export const CreateProjectRequest = {
  encode(message: CreateProjectRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.image.length !== 0) {
      writer.uint32(10).bytes(message.image);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.abbreviation !== "") {
      writer.uint32(26).string(message.abbreviation);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateProjectRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateProjectRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.image = reader.bytes();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.abbreviation = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreateProjectRequest {
    return {
      image: isSet(object.image) ? bytesFromBase64(object.image) : new Uint8Array(0),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      abbreviation: isSet(object.abbreviation) ? globalThis.String(object.abbreviation) : "",
    };
  },

  toJSON(message: CreateProjectRequest): unknown {
    const obj: any = {};
    if (message.image.length !== 0) {
      obj.image = base64FromBytes(message.image);
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    if (message.abbreviation !== "") {
      obj.abbreviation = message.abbreviation;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateProjectRequest>, I>>(base?: I): CreateProjectRequest {
    return CreateProjectRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateProjectRequest>, I>>(object: I): CreateProjectRequest {
    const message = createBaseCreateProjectRequest();
    message.image = object.image ?? new Uint8Array(0);
    message.name = object.name ?? "";
    message.abbreviation = object.abbreviation ?? "";
    return message;
  },
};

function createBaseCreateProjectResponse(): CreateProjectResponse {
  return { projectId: BigInt("0"), name: "", abbreviation: "", thumbnail: "" };
}

export const CreateProjectResponse = {
  encode(message: CreateProjectResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.projectId) !== message.projectId) {
        throw new globalThis.Error("value provided for field message.projectId of type int64 too large");
      }
      writer.uint32(8).int64(message.projectId.toString());
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    if (message.abbreviation !== "") {
      writer.uint32(26).string(message.abbreviation);
    }
    if (message.thumbnail !== "") {
      writer.uint32(34).string(message.thumbnail);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateProjectResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateProjectResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.projectId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.abbreviation = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.thumbnail = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreateProjectResponse {
    return {
      projectId: isSet(object.projectId) ? BigInt(object.projectId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      abbreviation: isSet(object.abbreviation) ? globalThis.String(object.abbreviation) : "",
      thumbnail: isSet(object.thumbnail) ? globalThis.String(object.thumbnail) : "",
    };
  },

  toJSON(message: CreateProjectResponse): unknown {
    const obj: any = {};
    if (message.projectId !== BigInt("0")) {
      obj.projectId = message.projectId.toString();
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    if (message.abbreviation !== "") {
      obj.abbreviation = message.abbreviation;
    }
    if (message.thumbnail !== "") {
      obj.thumbnail = message.thumbnail;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateProjectResponse>, I>>(base?: I): CreateProjectResponse {
    return CreateProjectResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateProjectResponse>, I>>(object: I): CreateProjectResponse {
    const message = createBaseCreateProjectResponse();
    message.projectId = object.projectId ?? BigInt("0");
    message.name = object.name ?? "";
    message.abbreviation = object.abbreviation ?? "";
    message.thumbnail = object.thumbnail ?? "";
    return message;
  },
};

function createBaseCreateEpisodeRequest(): CreateEpisodeRequest {
  return { projectId: BigInt("0"), name: "" };
}

export const CreateEpisodeRequest = {
  encode(message: CreateEpisodeRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.projectId) !== message.projectId) {
        throw new globalThis.Error("value provided for field message.projectId of type int64 too large");
      }
      writer.uint32(8).int64(message.projectId.toString());
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateEpisodeRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateEpisodeRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.projectId = longToBigint(reader.int64() as Long);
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

  fromJSON(object: any): CreateEpisodeRequest {
    return {
      projectId: isSet(object.projectId) ? BigInt(object.projectId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: CreateEpisodeRequest): unknown {
    const obj: any = {};
    if (message.projectId !== BigInt("0")) {
      obj.projectId = message.projectId.toString();
    }
    if (message.name !== "") {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateEpisodeRequest>, I>>(base?: I): CreateEpisodeRequest {
    return CreateEpisodeRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateEpisodeRequest>, I>>(object: I): CreateEpisodeRequest {
    const message = createBaseCreateEpisodeRequest();
    message.projectId = object.projectId ?? BigInt("0");
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseCreateEpisodeResponse(): CreateEpisodeResponse {
  return { episodeId: BigInt("0"), name: "", status: 0, nickname: "" };
}

export const CreateEpisodeResponse = {
  encode(message: CreateEpisodeResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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
    if (message.nickname !== "") {
      writer.uint32(34).string(message.nickname);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateEpisodeResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateEpisodeResponse();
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

          message.nickname = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreateEpisodeResponse {
    return {
      episodeId: isSet(object.episodeId) ? BigInt(object.episodeId) : BigInt("0"),
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      nickname: isSet(object.nickname) ? globalThis.String(object.nickname) : "",
    };
  },

  toJSON(message: CreateEpisodeResponse): unknown {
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
    if (message.nickname !== "") {
      obj.nickname = message.nickname;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateEpisodeResponse>, I>>(base?: I): CreateEpisodeResponse {
    return CreateEpisodeResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateEpisodeResponse>, I>>(object: I): CreateEpisodeResponse {
    const message = createBaseCreateEpisodeResponse();
    message.episodeId = object.episodeId ?? BigInt("0");
    message.name = object.name ?? "";
    message.status = object.status ?? 0;
    message.nickname = object.nickname ?? "";
    return message;
  },
};

function createBaseListEpisodesRequest(): ListEpisodesRequest {
  return { projectId: BigInt("0"), skip: 0, limit: 0 };
}

export const ListEpisodesRequest = {
  encode(message: ListEpisodesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.projectId) !== message.projectId) {
        throw new globalThis.Error("value provided for field message.projectId of type int64 too large");
      }
      writer.uint32(8).int64(message.projectId.toString());
    }
    if (message.skip !== 0) {
      writer.uint32(16).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(24).int32(message.limit);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodesRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodesRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.projectId = longToBigint(reader.int64() as Long);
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

  fromJSON(object: any): ListEpisodesRequest {
    return {
      projectId: isSet(object.projectId) ? BigInt(object.projectId) : BigInt("0"),
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
    };
  },

  toJSON(message: ListEpisodesRequest): unknown {
    const obj: any = {};
    if (message.projectId !== BigInt("0")) {
      obj.projectId = message.projectId.toString();
    }
    if (message.skip !== 0) {
      obj.skip = Math.round(message.skip);
    }
    if (message.limit !== 0) {
      obj.limit = Math.round(message.limit);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodesRequest>, I>>(base?: I): ListEpisodesRequest {
    return ListEpisodesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodesRequest>, I>>(object: I): ListEpisodesRequest {
    const message = createBaseListEpisodesRequest();
    message.projectId = object.projectId ?? BigInt("0");
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    return message;
  },
};

function createBaseListEpisodesResponse(): ListEpisodesResponse {
  return { totalCount: 0, episodes: [] };
}

export const ListEpisodesResponse = {
  encode(message: ListEpisodesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.episodes) {
      Episode.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListEpisodesResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListEpisodesResponse();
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

          message.episodes.push(Episode.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListEpisodesResponse {
    return {
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      episodes: globalThis.Array.isArray(object?.episodes) ? object.episodes.map((e: any) => Episode.fromJSON(e)) : [],
    };
  },

  toJSON(message: ListEpisodesResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== 0) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.episodes?.length) {
      obj.episodes = message.episodes.map((e) => Episode.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodesResponse>, I>>(base?: I): ListEpisodesResponse {
    return ListEpisodesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodesResponse>, I>>(object: I): ListEpisodesResponse {
    const message = createBaseListEpisodesResponse();
    message.totalCount = object.totalCount ?? 0;
    message.episodes = object.episodes?.map((e) => Episode.fromPartial(e)) || [];
    return message;
  },
};

export interface ProjectService {
  /** 프로젝트 상세 정보 조회 */
  GetProject(request: GetProjectRequest): Promise<GetProjectResponse>;
  /** 프로젝트 리스트 조회 */
  ListProjects(request: ListProjectsRequest): Promise<ListProjectsResponse>;
  /** 프로젝트 생성 */
  CreateProject(request: CreateProjectRequest): Promise<CreateProjectResponse>;
  /** 회차 생성 */
  CreateEpisode(request: CreateEpisodeRequest): Promise<CreateEpisodeResponse>;
  /** 회차 리스트 조회 */
  ListEpisodes(request: ListEpisodesRequest): Promise<ListEpisodesResponse>;
}

export const ProjectServiceServiceName = "webtoon_viewer.rpc.v1.ProjectService";
export class ProjectServiceClientImpl implements ProjectService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || ProjectServiceServiceName;
    this.rpc = rpc;
    this.GetProject = this.GetProject.bind(this);
    this.ListProjects = this.ListProjects.bind(this);
    this.CreateProject = this.CreateProject.bind(this);
    this.CreateEpisode = this.CreateEpisode.bind(this);
    this.ListEpisodes = this.ListEpisodes.bind(this);
  }
  GetProject(request: GetProjectRequest): Promise<GetProjectResponse> {
    const data = GetProjectRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetProject", data);
    return promise.then((data) => GetProjectResponse.decode(_m0.Reader.create(data)));
  }

  ListProjects(request: ListProjectsRequest): Promise<ListProjectsResponse> {
    const data = ListProjectsRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListProjects", data);
    return promise.then((data) => ListProjectsResponse.decode(_m0.Reader.create(data)));
  }

  CreateProject(request: CreateProjectRequest): Promise<CreateProjectResponse> {
    const data = CreateProjectRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateProject", data);
    return promise.then((data) => CreateProjectResponse.decode(_m0.Reader.create(data)));
  }

  CreateEpisode(request: CreateEpisodeRequest): Promise<CreateEpisodeResponse> {
    const data = CreateEpisodeRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateEpisode", data);
    return promise.then((data) => CreateEpisodeResponse.decode(_m0.Reader.create(data)));
  }

  ListEpisodes(request: ListEpisodesRequest): Promise<ListEpisodesResponse> {
    const data = ListEpisodesRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListEpisodes", data);
    return promise.then((data) => ListEpisodesResponse.decode(_m0.Reader.create(data)));
  }
}

interface Rpc {
  request(service: string, method: string, data: Uint8Array): Promise<Uint8Array>;
}

function bytesFromBase64(b64: string): Uint8Array {
  if (globalThis.Buffer) {
    return Uint8Array.from(globalThis.Buffer.from(b64, "base64"));
  } else {
    const bin = globalThis.atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; ++i) {
      arr[i] = bin.charCodeAt(i);
    }
    return arr;
  }
}

function base64FromBytes(arr: Uint8Array): string {
  if (globalThis.Buffer) {
    return globalThis.Buffer.from(arr).toString("base64");
  } else {
    const bin: string[] = [];
    arr.forEach((byte) => {
      bin.push(globalThis.String.fromCharCode(byte));
    });
    return globalThis.btoa(bin.join(""));
  }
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
