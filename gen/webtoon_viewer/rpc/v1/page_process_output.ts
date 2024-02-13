/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { OutputReaction, OutputReactionStatistic } from "./output_reaction";
import Long = require("long");

export interface PageProcessOutput {
  /** 페이지-공정-아웃풋 ID */
  id: bigint;
  /** 페이지-공정-아웃풋 버전 */
  version: number;
  /** 페이지-공정-아웃풋 이미지 key & url */
  outputImage: string;
}

export interface PageProcessOutputDetail {
  /** 페이지-공정-아웃풋 ID */
  id: bigint;
  /** 페이지-공정-아웃풋 버전 */
  version: number;
  /** 페이지-공정-아웃풋 이미지 key & url */
  image: string;
  myReaction?:
    | OutputReaction
    | undefined;
  /** 해당 페이지-공정-아웃풋 리액션 목록 */
  outputReactionStatistics: OutputReactionStatistic[];
}

/**
 * Thumbnail(이미지)의 경우 multi/form-data를 통해 전송
 * 아래의 형태로 전송 됩니다.
 */
export interface CreateEpisodePageProcessOutputRequest {
  /** 페이지-페이지 ID (파라미터) */
  episodePageId: bigint;
  /** 페이지-공정 ID (파라미터) */
  episodeProcessId: bigint;
  image: Uint8Array;
}

export interface DeleteEpisodePageProcessOutputRequest {
  pageProcessOutputId: bigint;
}

function createBasePageProcessOutput(): PageProcessOutput {
  return { id: BigInt("0"), version: 0, outputImage: "" };
}

export const PageProcessOutput = {
  encode(message: PageProcessOutput, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== BigInt("0")) {
      if (BigInt.asIntN(64, message.id) !== message.id) {
        throw new globalThis.Error("value provided for field message.id of type int64 too large");
      }
      writer.uint32(8).int64(message.id.toString());
    }
    if (message.version !== 0) {
      writer.uint32(16).int32(message.version);
    }
    if (message.outputImage !== "") {
      writer.uint32(26).string(message.outputImage);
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

          message.id = longToBigint(reader.int64() as Long);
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
      id: isSet(object.id) ? BigInt(object.id) : BigInt("0"),
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
      outputImage: isSet(object.outputImage) ? globalThis.String(object.outputImage) : "",
    };
  },

  toJSON(message: PageProcessOutput): unknown {
    const obj: any = {};
    if (message.id !== BigInt("0")) {
      obj.id = message.id.toString();
    }
    if (message.version !== 0) {
      obj.version = Math.round(message.version);
    }
    if (message.outputImage !== "") {
      obj.outputImage = message.outputImage;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PageProcessOutput>, I>>(base?: I): PageProcessOutput {
    return PageProcessOutput.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PageProcessOutput>, I>>(object: I): PageProcessOutput {
    const message = createBasePageProcessOutput();
    message.id = object.id ?? BigInt("0");
    message.version = object.version ?? 0;
    message.outputImage = object.outputImage ?? "";
    return message;
  },
};

function createBasePageProcessOutputDetail(): PageProcessOutputDetail {
  return { id: BigInt("0"), version: 0, image: "", myReaction: undefined, outputReactionStatistics: [] };
}

export const PageProcessOutputDetail = {
  encode(message: PageProcessOutputDetail, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== BigInt("0")) {
      if (BigInt.asIntN(64, message.id) !== message.id) {
        throw new globalThis.Error("value provided for field message.id of type int64 too large");
      }
      writer.uint32(8).int64(message.id.toString());
    }
    if (message.version !== 0) {
      writer.uint32(16).int32(message.version);
    }
    if (message.image !== "") {
      writer.uint32(26).string(message.image);
    }
    if (message.myReaction !== undefined) {
      OutputReaction.encode(message.myReaction, writer.uint32(34).fork()).ldelim();
    }
    for (const v of message.outputReactionStatistics) {
      OutputReactionStatistic.encode(v!, writer.uint32(42).fork()).ldelim();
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

          message.id = longToBigint(reader.int64() as Long);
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

          message.myReaction = OutputReaction.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.outputReactionStatistics.push(OutputReactionStatistic.decode(reader, reader.uint32()));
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
      id: isSet(object.id) ? BigInt(object.id) : BigInt("0"),
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
      image: isSet(object.image) ? globalThis.String(object.image) : "",
      myReaction: isSet(object.myReaction) ? OutputReaction.fromJSON(object.myReaction) : undefined,
      outputReactionStatistics: globalThis.Array.isArray(object?.outputReactionStatistics)
        ? object.outputReactionStatistics.map((e: any) => OutputReactionStatistic.fromJSON(e))
        : [],
    };
  },

  toJSON(message: PageProcessOutputDetail): unknown {
    const obj: any = {};
    if (message.id !== BigInt("0")) {
      obj.id = message.id.toString();
    }
    if (message.version !== 0) {
      obj.version = Math.round(message.version);
    }
    if (message.image !== "") {
      obj.image = message.image;
    }
    if (message.myReaction !== undefined) {
      obj.myReaction = OutputReaction.toJSON(message.myReaction);
    }
    if (message.outputReactionStatistics?.length) {
      obj.outputReactionStatistics = message.outputReactionStatistics.map((e) => OutputReactionStatistic.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PageProcessOutputDetail>, I>>(base?: I): PageProcessOutputDetail {
    return PageProcessOutputDetail.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PageProcessOutputDetail>, I>>(object: I): PageProcessOutputDetail {
    const message = createBasePageProcessOutputDetail();
    message.id = object.id ?? BigInt("0");
    message.version = object.version ?? 0;
    message.image = object.image ?? "";
    message.myReaction = (object.myReaction !== undefined && object.myReaction !== null)
      ? OutputReaction.fromPartial(object.myReaction)
      : undefined;
    message.outputReactionStatistics =
      object.outputReactionStatistics?.map((e) => OutputReactionStatistic.fromPartial(e)) || [];
    return message;
  },
};

function createBaseCreateEpisodePageProcessOutputRequest(): CreateEpisodePageProcessOutputRequest {
  return { episodePageId: BigInt("0"), episodeProcessId: BigInt("0"), image: new Uint8Array(0) };
}

export const CreateEpisodePageProcessOutputRequest = {
  encode(message: CreateEpisodePageProcessOutputRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodePageId) !== message.episodePageId) {
        throw new globalThis.Error("value provided for field message.episodePageId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodePageId.toString());
    }
    if (message.episodeProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeProcessId) !== message.episodeProcessId) {
        throw new globalThis.Error("value provided for field message.episodeProcessId of type int64 too large");
      }
      writer.uint32(16).int64(message.episodeProcessId.toString());
    }
    if (message.image.length !== 0) {
      writer.uint32(26).bytes(message.image);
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

          message.episodePageId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.episodeProcessId = longToBigint(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.image = reader.bytes();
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
      episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0"),
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      image: isSet(object.image) ? bytesFromBase64(object.image) : new Uint8Array(0),
    };
  },

  toJSON(message: CreateEpisodePageProcessOutputRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
    }
    if (message.episodeProcessId !== BigInt("0")) {
      obj.episodeProcessId = message.episodeProcessId.toString();
    }
    if (message.image.length !== 0) {
      obj.image = base64FromBytes(message.image);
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
    message.episodePageId = object.episodePageId ?? BigInt("0");
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.image = object.image ?? new Uint8Array(0);
    return message;
  },
};

function createBaseDeleteEpisodePageProcessOutputRequest(): DeleteEpisodePageProcessOutputRequest {
  return { pageProcessOutputId: BigInt("0") };
}

export const DeleteEpisodePageProcessOutputRequest = {
  encode(message: DeleteEpisodePageProcessOutputRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessOutputId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.pageProcessOutputId) !== message.pageProcessOutputId) {
        throw new globalThis.Error("value provided for field message.pageProcessOutputId of type int64 too large");
      }
      writer.uint32(8).int64(message.pageProcessOutputId.toString());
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

          message.pageProcessOutputId = longToBigint(reader.int64() as Long);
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
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? BigInt(object.pageProcessOutputId) : BigInt("0"),
    };
  },

  toJSON(message: DeleteEpisodePageProcessOutputRequest): unknown {
    const obj: any = {};
    if (message.pageProcessOutputId !== BigInt("0")) {
      obj.pageProcessOutputId = message.pageProcessOutputId.toString();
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
    message.pageProcessOutputId = object.pageProcessOutputId ?? BigInt("0");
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
