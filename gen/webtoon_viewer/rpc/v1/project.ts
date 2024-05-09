/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { File } from "./file";
import { Episode, EpisodeDetail, Project, ProjectDetail } from "./types";

export interface GetProjectRequest {
  /** 프로젝트 ID (파라미터) */
  projectId: number;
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
  image:
    | File
    | undefined;
  /** 프로젝트 이름 */
  name: string;
  /** 프로젝트 약어 */
  abbreviation: string;
}

export interface CreateEpisodeRequest {
  /** 프로젝트 ID (파라미터) */
  projectId: number;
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

export interface ListEpisodesRequest {
  /** 프로젝트 ID (파라미터) */
  projectId: number;
  /** 회차 리스트 호출시 시작 인덱스 (쿼리) */
  skip: number;
  /** 한번에 요청하는 에피소디 최대 개수 (쿼리) */
  limit: number;
  /** 이름 순 정렬 방식 (쿼리) */
  sort: string;
}

export interface ListEpisodesResponse {
  /**
   * 페이지네이션을 위한 총 회차 개수
   * TODO: 인피니티 스크롤로 진행하는 경우 해당 정보 필요 없음
   */
  totalCount: number;
  episodes: EpisodeDetail[];
}

function createBaseGetProjectRequest(): GetProjectRequest {
  return { projectId: 0 };
}

export const GetProjectRequest = {
  encode(message: GetProjectRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== 0) {
      writer.uint32(8).int64(message.projectId);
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

  fromJSON(object: any): GetProjectRequest {
    return { projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : 0 };
  },

  toJSON(message: GetProjectRequest): unknown {
    const obj: any = {};
    if (message.projectId !== undefined) {
      obj.projectId = Math.round(message.projectId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetProjectRequest>, I>>(base?: I): GetProjectRequest {
    return GetProjectRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetProjectRequest>, I>>(object: I): GetProjectRequest {
    const message = createBaseGetProjectRequest();
    message.projectId = object.projectId ?? 0;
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
    if (message.skip !== undefined) {
      obj.skip = Math.round(message.skip);
    }
    if (message.limit !== undefined) {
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
  return { image: undefined, name: "", abbreviation: "" };
}

export const CreateProjectRequest = {
  encode(message: CreateProjectRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.image !== undefined) {
      File.encode(message.image, writer.uint32(10).fork()).ldelim();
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

          message.image = File.decode(reader, reader.uint32());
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
      image: isSet(object.image) ? File.fromJSON(object.image) : undefined,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      abbreviation: isSet(object.abbreviation) ? globalThis.String(object.abbreviation) : "",
    };
  },

  toJSON(message: CreateProjectRequest): unknown {
    const obj: any = {};
    if (message.image !== undefined) {
      obj.image = File.toJSON(message.image);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    if (message.abbreviation !== undefined) {
      obj.abbreviation = message.abbreviation;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateProjectRequest>, I>>(base?: I): CreateProjectRequest {
    return CreateProjectRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateProjectRequest>, I>>(object: I): CreateProjectRequest {
    const message = createBaseCreateProjectRequest();
    message.image = (object.image !== undefined && object.image !== null) ? File.fromPartial(object.image) : undefined;
    message.name = object.name ?? "";
    message.abbreviation = object.abbreviation ?? "";
    return message;
  },
};

function createBaseCreateEpisodeRequest(): CreateEpisodeRequest {
  return { projectId: 0, name: "", useEpisodeCutCount: false, cutCount: undefined, treatment: undefined };
}

export const CreateEpisodeRequest = {
  encode(message: CreateEpisodeRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== 0) {
      writer.uint32(8).int64(message.projectId);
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

          message.projectId = longToNumber(reader.int64() as Long);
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

  fromJSON(object: any): CreateEpisodeRequest {
    return {
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
      useEpisodeCutCount: isSet(object.useEpisodeCutCount) ? globalThis.Boolean(object.useEpisodeCutCount) : false,
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : undefined,
      treatment: isSet(object.treatment) ? globalThis.String(object.treatment) : undefined,
    };
  },

  toJSON(message: CreateEpisodeRequest): unknown {
    const obj: any = {};
    if (message.projectId !== undefined) {
      obj.projectId = Math.round(message.projectId);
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

  create<I extends Exact<DeepPartial<CreateEpisodeRequest>, I>>(base?: I): CreateEpisodeRequest {
    return CreateEpisodeRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateEpisodeRequest>, I>>(object: I): CreateEpisodeRequest {
    const message = createBaseCreateEpisodeRequest();
    message.projectId = object.projectId ?? 0;
    message.name = object.name ?? "";
    message.useEpisodeCutCount = object.useEpisodeCutCount ?? false;
    message.cutCount = object.cutCount ?? undefined;
    message.treatment = object.treatment ?? undefined;
    return message;
  },
};

function createBaseListEpisodesRequest(): ListEpisodesRequest {
  return { projectId: 0, skip: 0, limit: 0, sort: "" };
}

export const ListEpisodesRequest = {
  encode(message: ListEpisodesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== 0) {
      writer.uint32(8).int64(message.projectId);
    }
    if (message.skip !== 0) {
      writer.uint32(16).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(24).int32(message.limit);
    }
    if (message.sort !== "") {
      writer.uint32(34).string(message.sort);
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

          message.projectId = longToNumber(reader.int64() as Long);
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
          if (tag !== 34) {
            break;
          }

          message.sort = reader.string();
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
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : 0,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
      sort: isSet(object.sort) ? globalThis.String(object.sort) : "",
    };
  },

  toJSON(message: ListEpisodesRequest): unknown {
    const obj: any = {};
    if (message.projectId !== undefined) {
      obj.projectId = Math.round(message.projectId);
    }
    if (message.skip !== undefined) {
      obj.skip = Math.round(message.skip);
    }
    if (message.limit !== undefined) {
      obj.limit = Math.round(message.limit);
    }
    if (message.sort !== undefined) {
      obj.sort = message.sort;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodesRequest>, I>>(base?: I): ListEpisodesRequest {
    return ListEpisodesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodesRequest>, I>>(object: I): ListEpisodesRequest {
    const message = createBaseListEpisodesRequest();
    message.projectId = object.projectId ?? 0;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    message.sort = object.sort ?? "";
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
      EpisodeDetail.encode(v!, writer.uint32(18).fork()).ldelim();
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

          message.episodes.push(EpisodeDetail.decode(reader, reader.uint32()));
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
      episodes: globalThis.Array.isArray(object?.episodes)
        ? object.episodes.map((e: any) => EpisodeDetail.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListEpisodesResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.episodes?.length) {
      obj.episodes = message.episodes.map((e) => EpisodeDetail.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListEpisodesResponse>, I>>(base?: I): ListEpisodesResponse {
    return ListEpisodesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListEpisodesResponse>, I>>(object: I): ListEpisodesResponse {
    const message = createBaseListEpisodesResponse();
    message.totalCount = object.totalCount ?? 0;
    message.episodes = object.episodes?.map((e) => EpisodeDetail.fromPartial(e)) || [];
    return message;
  },
};

export interface ProjectService {
  /** 프로젝트 상세 정보 조회 */
  GetProject(request: GetProjectRequest): Promise<ProjectDetail>;
  /** 프로젝트 리스트 조회 */
  ListProjects(request: ListProjectsRequest): Promise<ListProjectsResponse>;
  /** 프로젝트 생성 */
  CreateProject(request: CreateProjectRequest): Promise<Project>;
  /** 회차 생성 */
  CreateEpisode(request: CreateEpisodeRequest): Promise<Episode>;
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
  GetProject(request: GetProjectRequest): Promise<ProjectDetail> {
    const data = GetProjectRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetProject", data);
    return promise.then((data) => ProjectDetail.decode(_m0.Reader.create(data)));
  }

  ListProjects(request: ListProjectsRequest): Promise<ListProjectsResponse> {
    const data = ListProjectsRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListProjects", data);
    return promise.then((data) => ListProjectsResponse.decode(_m0.Reader.create(data)));
  }

  CreateProject(request: CreateProjectRequest): Promise<Project> {
    const data = CreateProjectRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateProject", data);
    return promise.then((data) => Project.decode(_m0.Reader.create(data)));
  }

  CreateEpisode(request: CreateEpisodeRequest): Promise<Episode> {
    const data = CreateEpisodeRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateEpisode", data);
    return promise.then((data) => Episode.decode(_m0.Reader.create(data)));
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
