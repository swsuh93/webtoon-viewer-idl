/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { Image } from "./image";
import { OutputReaction, OutputReactionStatistic } from "./output_reaction";

export interface PageProcessOutput {
  /** 페이지-공정-아웃풋 ID */
  id: number;
  /** 페이지-공정-아웃풋 버전 */
  version: number;
  /** 페이지-공정-아웃풋 이미지 key & url */
  image: string;
  /** 파일명 */
  filename: string;
}

export interface PageProcessOutputDetail {
  /** 페이지-공정-아웃풋 ID */
  id: number;
  /** 페이지-공정-아웃풋 버전 */
  version: number;
  /** 페이지-공정-아웃풋 이미지 key & url */
  image: string;
  /** 파일명 */
  filename: string;
  myReaction?:
    | OutputReaction
    | undefined;
  /** 해당 페이지-공정-아웃풋 리액션 목록 */
  outputReactionStatistics: OutputReactionStatistic[];
  /** 현재 View 상태 */
  isView?: boolean | undefined;
  latestVersion: boolean;
}

/**
 * Thumbnail(이미지)의 경우 multi/form-data를 통해 전송
 * 아래의 형태로 전송 됩니다.
 */
export interface CreateEpisodePageProcessOutputRequest {
  /** 페이지-공정 ID (파라미터) */
  pageProcessId: number;
  imageRaw?: Uint8Array | undefined;
  image?: Image | undefined;
}

export interface DeleteEpisodePageProcessOutputRequest {
  pageProcessOutputId: number;
}

function createBasePageProcessOutput(): PageProcessOutput {
  return { id: 0, version: 0, image: "", filename: "" };
}

export const PageProcessOutput = {
  encode(message: PageProcessOutput, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.version !== 0) {
      writer.uint32(16).int32(message.version);
    }
    if (message.image !== "") {
      writer.uint32(26).string(message.image);
    }
    if (message.filename !== "") {
      writer.uint32(34).string(message.filename);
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

          message.id = longToNumber(reader.int64() as Long);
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

          message.image = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.filename = reader.string();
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
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
      image: isSet(object.image) ? globalThis.String(object.image) : "",
      filename: isSet(object.filename) ? globalThis.String(object.filename) : "",
    };
  },

  toJSON(message: PageProcessOutput): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.version !== undefined) {
      obj.version = Math.round(message.version);
    }
    if (message.image !== undefined) {
      obj.image = message.image;
    }
    if (message.filename !== undefined) {
      obj.filename = message.filename;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PageProcessOutput>, I>>(base?: I): PageProcessOutput {
    return PageProcessOutput.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PageProcessOutput>, I>>(object: I): PageProcessOutput {
    const message = createBasePageProcessOutput();
    message.id = object.id ?? 0;
    message.version = object.version ?? 0;
    message.image = object.image ?? "";
    message.filename = object.filename ?? "";
    return message;
  },
};

function createBasePageProcessOutputDetail(): PageProcessOutputDetail {
  return {
    id: 0,
    version: 0,
    image: "",
    filename: "",
    myReaction: undefined,
    outputReactionStatistics: [],
    isView: undefined,
    latestVersion: false,
  };
}

export const PageProcessOutputDetail = {
  encode(message: PageProcessOutputDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.version !== 0) {
      writer.uint32(16).int32(message.version);
    }
    if (message.image !== "") {
      writer.uint32(26).string(message.image);
    }
    if (message.filename !== "") {
      writer.uint32(34).string(message.filename);
    }
    if (message.myReaction !== undefined) {
      OutputReaction.encode(message.myReaction, writer.uint32(42).fork()).ldelim();
    }
    for (const v of message.outputReactionStatistics) {
      OutputReactionStatistic.encode(v!, writer.uint32(50).fork()).ldelim();
    }
    if (message.isView !== undefined) {
      writer.uint32(56).bool(message.isView);
    }
    if (message.latestVersion === true) {
      writer.uint32(64).bool(message.latestVersion);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PageProcessOutputDetail {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePageProcessOutputDetail();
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

          message.version = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.image = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.filename = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.myReaction = OutputReaction.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.outputReactionStatistics.push(OutputReactionStatistic.decode(reader, reader.uint32()));
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }

          message.isView = reader.bool();
          continue;
        case 8:
          if (tag !== 64) {
            break;
          }

          message.latestVersion = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PageProcessOutputDetail {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
      image: isSet(object.image) ? globalThis.String(object.image) : "",
      filename: isSet(object.filename) ? globalThis.String(object.filename) : "",
      myReaction: isSet(object.myReaction) ? OutputReaction.fromJSON(object.myReaction) : undefined,
      outputReactionStatistics: globalThis.Array.isArray(object?.outputReactionStatistics)
        ? object.outputReactionStatistics.map((e: any) => OutputReactionStatistic.fromJSON(e))
        : [],
      isView: isSet(object.isView) ? globalThis.Boolean(object.isView) : undefined,
      latestVersion: isSet(object.latestVersion) ? globalThis.Boolean(object.latestVersion) : false,
    };
  },

  toJSON(message: PageProcessOutputDetail): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.version !== undefined) {
      obj.version = Math.round(message.version);
    }
    if (message.image !== undefined) {
      obj.image = message.image;
    }
    if (message.filename !== undefined) {
      obj.filename = message.filename;
    }
    if (message.myReaction !== undefined) {
      obj.myReaction = OutputReaction.toJSON(message.myReaction);
    }
    if (message.outputReactionStatistics?.length) {
      obj.outputReactionStatistics = message.outputReactionStatistics.map((e) => OutputReactionStatistic.toJSON(e));
    }
    if (message.isView !== undefined) {
      obj.isView = message.isView;
    }
    if (message.latestVersion !== undefined) {
      obj.latestVersion = message.latestVersion;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PageProcessOutputDetail>, I>>(base?: I): PageProcessOutputDetail {
    return PageProcessOutputDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PageProcessOutputDetail>, I>>(object: I): PageProcessOutputDetail {
    const message = createBasePageProcessOutputDetail();
    message.id = object.id ?? 0;
    message.version = object.version ?? 0;
    message.image = object.image ?? "";
    message.filename = object.filename ?? "";
    message.myReaction = (object.myReaction !== undefined && object.myReaction !== null)
      ? OutputReaction.fromPartial(object.myReaction)
      : undefined;
    message.outputReactionStatistics =
      object.outputReactionStatistics?.map((e) => OutputReactionStatistic.fromPartial(e)) || [];
    message.isView = object.isView ?? undefined;
    message.latestVersion = object.latestVersion ?? false;
    return message;
  },
};

function createBaseCreateEpisodePageProcessOutputRequest(): CreateEpisodePageProcessOutputRequest {
  return { pageProcessId: 0, imageRaw: undefined, image: undefined };
}

export const CreateEpisodePageProcessOutputRequest = {
  encode(message: CreateEpisodePageProcessOutputRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessId !== 0) {
      writer.uint32(8).int64(message.pageProcessId);
    }
    if (message.imageRaw !== undefined) {
      writer.uint32(18).bytes(message.imageRaw);
    }
    if (message.image !== undefined) {
      Image.encode(message.image, writer.uint32(26).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateEpisodePageProcessOutputRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateEpisodePageProcessOutputRequest();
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
          if (tag !== 18) {
            break;
          }

          message.imageRaw = reader.bytes();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.image = Image.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreateEpisodePageProcessOutputRequest {
    return {
      pageProcessId: isSet(object.pageProcessId) ? globalThis.Number(object.pageProcessId) : 0,
      imageRaw: isSet(object.imageRaw) ? bytesFromBase64(object.imageRaw) : undefined,
      image: isSet(object.image) ? Image.fromJSON(object.image) : undefined,
    };
  },

  toJSON(message: CreateEpisodePageProcessOutputRequest): unknown {
    const obj: any = {};
    if (message.pageProcessId !== undefined) {
      obj.pageProcessId = Math.round(message.pageProcessId);
    }
    if (message.imageRaw !== undefined) {
      obj.imageRaw = base64FromBytes(message.imageRaw);
    }
    if (message.image !== undefined) {
      obj.image = Image.toJSON(message.image);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateEpisodePageProcessOutputRequest>, I>>(
    base?: I,
  ): CreateEpisodePageProcessOutputRequest {
    return CreateEpisodePageProcessOutputRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateEpisodePageProcessOutputRequest>, I>>(
    object: I,
  ): CreateEpisodePageProcessOutputRequest {
    const message = createBaseCreateEpisodePageProcessOutputRequest();
    message.pageProcessId = object.pageProcessId ?? 0;
    message.imageRaw = object.imageRaw ?? undefined;
    message.image = (object.image !== undefined && object.image !== null) ? Image.fromPartial(object.image) : undefined;
    return message;
  },
};

function createBaseDeleteEpisodePageProcessOutputRequest(): DeleteEpisodePageProcessOutputRequest {
  return { pageProcessOutputId: 0 };
}

export const DeleteEpisodePageProcessOutputRequest = {
  encode(message: DeleteEpisodePageProcessOutputRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessOutputId !== 0) {
      writer.uint32(8).int64(message.pageProcessOutputId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeleteEpisodePageProcessOutputRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeleteEpisodePageProcessOutputRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.pageProcessOutputId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeleteEpisodePageProcessOutputRequest {
    return {
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? globalThis.Number(object.pageProcessOutputId) : 0,
    };
  },

  toJSON(message: DeleteEpisodePageProcessOutputRequest): unknown {
    const obj: any = {};
    if (message.pageProcessOutputId !== undefined) {
      obj.pageProcessOutputId = Math.round(message.pageProcessOutputId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteEpisodePageProcessOutputRequest>, I>>(
    base?: I,
  ): DeleteEpisodePageProcessOutputRequest {
    return DeleteEpisodePageProcessOutputRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteEpisodePageProcessOutputRequest>, I>>(
    object: I,
  ): DeleteEpisodePageProcessOutputRequest {
    const message = createBaseDeleteEpisodePageProcessOutputRequest();
    message.pageProcessOutputId = object.pageProcessOutputId ?? 0;
    return message;
  },
};

export interface PageProcessOutputService {
  /** 페이지-공정 아웃풋 생성 */
  CreateEpisodePageProcessOutput(request: CreateEpisodePageProcessOutputRequest): Promise<PageProcessOutput>;
  /** 페이지-공정 아웃풋 삭제 */
  DeleteEpisodePageProcessOutput(request: DeleteEpisodePageProcessOutputRequest): Promise<Empty>;
}

export const PageProcessOutputServiceServiceName = "webtoon_viewer.rpc.v1.PageProcessOutputService";
export class PageProcessOutputServiceClientImpl implements PageProcessOutputService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || PageProcessOutputServiceServiceName;
    this.rpc = rpc;
    this.CreateEpisodePageProcessOutput = this.CreateEpisodePageProcessOutput.bind(this);
    this.DeleteEpisodePageProcessOutput = this.DeleteEpisodePageProcessOutput.bind(this);
  }
  CreateEpisodePageProcessOutput(request: CreateEpisodePageProcessOutputRequest): Promise<PageProcessOutput> {
    const data = CreateEpisodePageProcessOutputRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateEpisodePageProcessOutput", data);
    return promise.then((data) => PageProcessOutput.decode(_m0.Reader.create(data)));
  }

  DeleteEpisodePageProcessOutput(request: DeleteEpisodePageProcessOutputRequest): Promise<Empty> {
    const data = DeleteEpisodePageProcessOutputRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeleteEpisodePageProcessOutput", data);
    return promise.then((data) => Empty.decode(_m0.Reader.create(data)));
  }
}

interface Rpc {
  request(service: string, method: string, data: Uint8Array): Promise<Uint8Array>;
}

function bytesFromBase64(b64: string): Uint8Array {
  if ((globalThis as any).Buffer) {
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
  if ((globalThis as any).Buffer) {
    return globalThis.Buffer.from(arr).toString("base64");
  } else {
    const bin: string[] = [];
    arr.forEach((byte) => {
      bin.push(globalThis.String.fromCharCode(byte));
    });
    return globalThis.btoa(bin.join(""));
  }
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
