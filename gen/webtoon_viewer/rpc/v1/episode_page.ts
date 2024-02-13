/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import { Status, statusFromJSON, statusToJSON } from "./enum";
import { PageProcessOutput } from "./episode";
import Long = require("long");

export interface DeleteEpisodePageRequest {
  /** 삭제할 회차-페이지 ID (파라미터) */
  episodePageId: bigint;
}

export interface DeleteEpisodePageResponse {
  done: string;
}

export interface UpdateEpisodePageRequest {
  /** 업데이트 할 회차-페이지 ID (파라미터) */
  episodePageId: bigint;
  /** 상태 업데이트 (optional) */
  status?:
    | number
    | undefined;
  /** 순서 업데이트 (optional) */
  rating?: number | undefined;
}

export interface UpdateEpisodePageResponse {
  /** 업데이트 된 회차-페이지 ID */
  episodePageId: bigint;
  /** 업데이트 된 회차-페이지 상태 */
  status?:
    | number
    | undefined;
  /** 업데이트 된 회차-페이지 순서 */
  rating?: number | undefined;
}

export interface GetPageProcessOutputRequest {
  /** 요청하는 페이지 ID (파라미터) */
  episodePageId: bigint;
  /** 요청하는 공정 ID (파라미터) */
  episodeProcessId: bigint;
  /** 요청할 페이지-공정 아웃풋 버전 (쿼리) */
  version?: number | undefined;
}

export interface GetPageProcessOutputResponse {
  /** 페이지-공정 ID */
  pageProcessId: bigint;
  /** 페이지-공정 상태 */
  status: Status;
  /** 페이지-공정 이미지 */
  pageProcessOutput: PageProcessOutput | undefined;
}

/**
 * Thumbnail(이미지)의 경우 multi/form-data를 통해 전송
 * 아래의 형태로 전송 됩니다.
 */
export interface CreatePageProcessOutputRequest {
  /** 페이지-페이지 ID (파라미터) */
  episodePageId: bigint;
  /** 페이지-공정 ID (파라미터) */
  episodeProcessId: bigint;
  image: Uint8Array;
}

export interface CreatePageProcessOutputResponse {
  /** 생성된 페이지-공정 ID */
  pageProcessId: bigint;
  /** 생성된 페이지-공정 버전 */
  version: number;
}

export interface DeletePageProcessOutputRequest {
  /** 삭제할 페이지-공정 ID (파라미터) */
  episodePageId: bigint;
  /** 삭제할 페이지-공정 버전 (파라미터) */
  episodeProcessId: bigint;
  /** 삭제할 페이지-공정 버전 (파라미터) */
  version: number;
}

export interface DeletePageProcessOutputResponse {
  done: string;
}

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

function createBaseDeleteEpisodePageResponse(): DeleteEpisodePageResponse {
  return { done: "" };
}

export const DeleteEpisodePageResponse = {
  encode(message: DeleteEpisodePageResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.done !== "") {
      writer.uint32(10).string(message.done);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeleteEpisodePageResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeleteEpisodePageResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.done = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeleteEpisodePageResponse {
    return { done: isSet(object.done) ? globalThis.String(object.done) : "" };
  },

  toJSON(message: DeleteEpisodePageResponse): unknown {
    const obj: any = {};
    if (message.done !== "") {
      obj.done = message.done;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteEpisodePageResponse>, I>>(base?: I): DeleteEpisodePageResponse {
    return DeleteEpisodePageResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteEpisodePageResponse>, I>>(object: I): DeleteEpisodePageResponse {
    const message = createBaseDeleteEpisodePageResponse();
    message.done = object.done ?? "";
    return message;
  },
};

function createBaseUpdateEpisodePageRequest(): UpdateEpisodePageRequest {
  return { episodePageId: BigInt("0"), status: undefined, rating: undefined };
}

export const UpdateEpisodePageRequest = {
  encode(message: UpdateEpisodePageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodePageId) !== message.episodePageId) {
        throw new globalThis.Error("value provided for field message.episodePageId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodePageId.toString());
    }
    if (message.status !== undefined) {
      writer.uint32(16).int32(message.status);
    }
    if (message.rating !== undefined) {
      writer.uint32(24).int32(message.rating);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateEpisodePageRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateEpisodePageRequest();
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

          message.status = reader.int32();
          continue;
        case 3:
          if (tag !== 24) {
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

  fromJSON(object: any): UpdateEpisodePageRequest {
    return {
      episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0"),
      status: isSet(object.status) ? globalThis.Number(object.status) : undefined,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : undefined,
    };
  },

  toJSON(message: UpdateEpisodePageRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
    }
    if (message.status !== undefined) {
      obj.status = Math.round(message.status);
    }
    if (message.rating !== undefined) {
      obj.rating = Math.round(message.rating);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateEpisodePageRequest>, I>>(base?: I): UpdateEpisodePageRequest {
    return UpdateEpisodePageRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateEpisodePageRequest>, I>>(object: I): UpdateEpisodePageRequest {
    const message = createBaseUpdateEpisodePageRequest();
    message.episodePageId = object.episodePageId ?? BigInt("0");
    message.status = object.status ?? undefined;
    message.rating = object.rating ?? undefined;
    return message;
  },
};

function createBaseUpdateEpisodePageResponse(): UpdateEpisodePageResponse {
  return { episodePageId: BigInt("0"), status: undefined, rating: undefined };
}

export const UpdateEpisodePageResponse = {
  encode(message: UpdateEpisodePageResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodePageId) !== message.episodePageId) {
        throw new globalThis.Error("value provided for field message.episodePageId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodePageId.toString());
    }
    if (message.status !== undefined) {
      writer.uint32(16).int32(message.status);
    }
    if (message.rating !== undefined) {
      writer.uint32(24).int32(message.rating);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateEpisodePageResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateEpisodePageResponse();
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

          message.status = reader.int32();
          continue;
        case 3:
          if (tag !== 24) {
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

  fromJSON(object: any): UpdateEpisodePageResponse {
    return {
      episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0"),
      status: isSet(object.status) ? globalThis.Number(object.status) : undefined,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : undefined,
    };
  },

  toJSON(message: UpdateEpisodePageResponse): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
    }
    if (message.status !== undefined) {
      obj.status = Math.round(message.status);
    }
    if (message.rating !== undefined) {
      obj.rating = Math.round(message.rating);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateEpisodePageResponse>, I>>(base?: I): UpdateEpisodePageResponse {
    return UpdateEpisodePageResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateEpisodePageResponse>, I>>(object: I): UpdateEpisodePageResponse {
    const message = createBaseUpdateEpisodePageResponse();
    message.episodePageId = object.episodePageId ?? BigInt("0");
    message.status = object.status ?? undefined;
    message.rating = object.rating ?? undefined;
    return message;
  },
};

function createBaseGetPageProcessOutputRequest(): GetPageProcessOutputRequest {
  return { episodePageId: BigInt("0"), episodeProcessId: BigInt("0"), version: undefined };
}

export const GetPageProcessOutputRequest = {
  encode(message: GetPageProcessOutputRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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
    if (message.version !== undefined) {
      writer.uint32(24).int32(message.version);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetPageProcessOutputRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetPageProcessOutputRequest();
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
          if (tag !== 24) {
            break;
          }

          message.version = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetPageProcessOutputRequest {
    return {
      episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0"),
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      version: isSet(object.version) ? globalThis.Number(object.version) : undefined,
    };
  },

  toJSON(message: GetPageProcessOutputRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
    }
    if (message.episodeProcessId !== BigInt("0")) {
      obj.episodeProcessId = message.episodeProcessId.toString();
    }
    if (message.version !== undefined) {
      obj.version = Math.round(message.version);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetPageProcessOutputRequest>, I>>(base?: I): GetPageProcessOutputRequest {
    return GetPageProcessOutputRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetPageProcessOutputRequest>, I>>(object: I): GetPageProcessOutputRequest {
    const message = createBaseGetPageProcessOutputRequest();
    message.episodePageId = object.episodePageId ?? BigInt("0");
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.version = object.version ?? undefined;
    return message;
  },
};

function createBaseGetPageProcessOutputResponse(): GetPageProcessOutputResponse {
  return { pageProcessId: BigInt("0"), status: 0, pageProcessOutput: undefined };
}

export const GetPageProcessOutputResponse = {
  encode(message: GetPageProcessOutputResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.pageProcessId) !== message.pageProcessId) {
        throw new globalThis.Error("value provided for field message.pageProcessId of type int64 too large");
      }
      writer.uint32(8).int64(message.pageProcessId.toString());
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    if (message.pageProcessOutput !== undefined) {
      PageProcessOutput.encode(message.pageProcessOutput, writer.uint32(26).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetPageProcessOutputResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetPageProcessOutputResponse();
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

          message.pageProcessOutput = PageProcessOutput.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetPageProcessOutputResponse {
    return {
      pageProcessId: isSet(object.pageProcessId) ? BigInt(object.pageProcessId) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      pageProcessOutput: isSet(object.pageProcessOutput)
        ? PageProcessOutput.fromJSON(object.pageProcessOutput)
        : undefined,
    };
  },

  toJSON(message: GetPageProcessOutputResponse): unknown {
    const obj: any = {};
    if (message.pageProcessId !== BigInt("0")) {
      obj.pageProcessId = message.pageProcessId.toString();
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.pageProcessOutput !== undefined) {
      obj.pageProcessOutput = PageProcessOutput.toJSON(message.pageProcessOutput);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetPageProcessOutputResponse>, I>>(base?: I): GetPageProcessOutputResponse {
    return GetPageProcessOutputResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetPageProcessOutputResponse>, I>>(object: I): GetPageProcessOutputResponse {
    const message = createBaseGetPageProcessOutputResponse();
    message.pageProcessId = object.pageProcessId ?? BigInt("0");
    message.status = object.status ?? 0;
    message.pageProcessOutput = (object.pageProcessOutput !== undefined && object.pageProcessOutput !== null)
      ? PageProcessOutput.fromPartial(object.pageProcessOutput)
      : undefined;
    return message;
  },
};

function createBaseCreatePageProcessOutputRequest(): CreatePageProcessOutputRequest {
  return { episodePageId: BigInt("0"), episodeProcessId: BigInt("0"), image: new Uint8Array(0) };
}

export const CreatePageProcessOutputRequest = {
  encode(message: CreatePageProcessOutputRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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

  decode(input: _m0.Reader | Uint8Array, length?: number): CreatePageProcessOutputRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreatePageProcessOutputRequest();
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

  fromJSON(object: any): CreatePageProcessOutputRequest {
    return {
      episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0"),
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      image: isSet(object.image) ? bytesFromBase64(object.image) : new Uint8Array(0),
    };
  },

  toJSON(message: CreatePageProcessOutputRequest): unknown {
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

  create<I extends Exact<DeepPartial<CreatePageProcessOutputRequest>, I>>(base?: I): CreatePageProcessOutputRequest {
    return CreatePageProcessOutputRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreatePageProcessOutputRequest>, I>>(
    object: I,
  ): CreatePageProcessOutputRequest {
    const message = createBaseCreatePageProcessOutputRequest();
    message.episodePageId = object.episodePageId ?? BigInt("0");
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.image = object.image ?? new Uint8Array(0);
    return message;
  },
};

function createBaseCreatePageProcessOutputResponse(): CreatePageProcessOutputResponse {
  return { pageProcessId: BigInt("0"), version: 0 };
}

export const CreatePageProcessOutputResponse = {
  encode(message: CreatePageProcessOutputResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.pageProcessId) !== message.pageProcessId) {
        throw new globalThis.Error("value provided for field message.pageProcessId of type int64 too large");
      }
      writer.uint32(8).int64(message.pageProcessId.toString());
    }
    if (message.version !== 0) {
      writer.uint32(16).int32(message.version);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreatePageProcessOutputResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreatePageProcessOutputResponse();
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

          message.version = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreatePageProcessOutputResponse {
    return {
      pageProcessId: isSet(object.pageProcessId) ? BigInt(object.pageProcessId) : BigInt("0"),
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
    };
  },

  toJSON(message: CreatePageProcessOutputResponse): unknown {
    const obj: any = {};
    if (message.pageProcessId !== BigInt("0")) {
      obj.pageProcessId = message.pageProcessId.toString();
    }
    if (message.version !== 0) {
      obj.version = Math.round(message.version);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreatePageProcessOutputResponse>, I>>(base?: I): CreatePageProcessOutputResponse {
    return CreatePageProcessOutputResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreatePageProcessOutputResponse>, I>>(
    object: I,
  ): CreatePageProcessOutputResponse {
    const message = createBaseCreatePageProcessOutputResponse();
    message.pageProcessId = object.pageProcessId ?? BigInt("0");
    message.version = object.version ?? 0;
    return message;
  },
};

function createBaseDeletePageProcessOutputRequest(): DeletePageProcessOutputRequest {
  return { episodePageId: BigInt("0"), episodeProcessId: BigInt("0"), version: 0 };
}

export const DeletePageProcessOutputRequest = {
  encode(message: DeletePageProcessOutputRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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
    if (message.version !== 0) {
      writer.uint32(24).int32(message.version);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeletePageProcessOutputRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeletePageProcessOutputRequest();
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
          if (tag !== 24) {
            break;
          }

          message.version = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeletePageProcessOutputRequest {
    return {
      episodePageId: isSet(object.episodePageId) ? BigInt(object.episodePageId) : BigInt("0"),
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
    };
  },

  toJSON(message: DeletePageProcessOutputRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== BigInt("0")) {
      obj.episodePageId = message.episodePageId.toString();
    }
    if (message.episodeProcessId !== BigInt("0")) {
      obj.episodeProcessId = message.episodeProcessId.toString();
    }
    if (message.version !== 0) {
      obj.version = Math.round(message.version);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeletePageProcessOutputRequest>, I>>(base?: I): DeletePageProcessOutputRequest {
    return DeletePageProcessOutputRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeletePageProcessOutputRequest>, I>>(
    object: I,
  ): DeletePageProcessOutputRequest {
    const message = createBaseDeletePageProcessOutputRequest();
    message.episodePageId = object.episodePageId ?? BigInt("0");
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.version = object.version ?? 0;
    return message;
  },
};

function createBaseDeletePageProcessOutputResponse(): DeletePageProcessOutputResponse {
  return { done: "" };
}

export const DeletePageProcessOutputResponse = {
  encode(message: DeletePageProcessOutputResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.done !== "") {
      writer.uint32(10).string(message.done);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeletePageProcessOutputResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeletePageProcessOutputResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.done = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeletePageProcessOutputResponse {
    return { done: isSet(object.done) ? globalThis.String(object.done) : "" };
  },

  toJSON(message: DeletePageProcessOutputResponse): unknown {
    const obj: any = {};
    if (message.done !== "") {
      obj.done = message.done;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeletePageProcessOutputResponse>, I>>(base?: I): DeletePageProcessOutputResponse {
    return DeletePageProcessOutputResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeletePageProcessOutputResponse>, I>>(
    object: I,
  ): DeletePageProcessOutputResponse {
    const message = createBaseDeletePageProcessOutputResponse();
    message.done = object.done ?? "";
    return message;
  },
};

export interface EpisodePageService {
  /** 회차 페이지 삭제 */
  DeleteEpisodePage(request: DeleteEpisodePageRequest): Promise<DeleteEpisodePageResponse>;
  /** 회차 페이지 수정 */
  UpdateEpisodePage(request: UpdateEpisodePageRequest): Promise<UpdateEpisodePageResponse>;
  /** 페이지-공정 아웃풋 단일 조회 */
  GetPageProcessOutput(request: GetPageProcessOutputRequest): Promise<GetPageProcessOutputResponse>;
  /** 페이지-공정 아웃풋 생성 */
  CreatePageProcessOutput(request: CreatePageProcessOutputRequest): Promise<CreatePageProcessOutputResponse>;
  /** 페이지-공정 아웃풋 삭제 */
  DeletePageProcessOutput(request: DeletePageProcessOutputRequest): Promise<DeletePageProcessOutputResponse>;
}

export const EpisodePageServiceServiceName = "webtoon_viewer.rpc.v1.EpisodePageService";
export class EpisodePageServiceClientImpl implements EpisodePageService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || EpisodePageServiceServiceName;
    this.rpc = rpc;
    this.DeleteEpisodePage = this.DeleteEpisodePage.bind(this);
    this.UpdateEpisodePage = this.UpdateEpisodePage.bind(this);
    this.GetPageProcessOutput = this.GetPageProcessOutput.bind(this);
    this.CreatePageProcessOutput = this.CreatePageProcessOutput.bind(this);
    this.DeletePageProcessOutput = this.DeletePageProcessOutput.bind(this);
  }
  DeleteEpisodePage(request: DeleteEpisodePageRequest): Promise<DeleteEpisodePageResponse> {
    const data = DeleteEpisodePageRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeleteEpisodePage", data);
    return promise.then((data) => DeleteEpisodePageResponse.decode(_m0.Reader.create(data)));
  }

  UpdateEpisodePage(request: UpdateEpisodePageRequest): Promise<UpdateEpisodePageResponse> {
    const data = UpdateEpisodePageRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateEpisodePage", data);
    return promise.then((data) => UpdateEpisodePageResponse.decode(_m0.Reader.create(data)));
  }

  GetPageProcessOutput(request: GetPageProcessOutputRequest): Promise<GetPageProcessOutputResponse> {
    const data = GetPageProcessOutputRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetPageProcessOutput", data);
    return promise.then((data) => GetPageProcessOutputResponse.decode(_m0.Reader.create(data)));
  }

  CreatePageProcessOutput(request: CreatePageProcessOutputRequest): Promise<CreatePageProcessOutputResponse> {
    const data = CreatePageProcessOutputRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreatePageProcessOutput", data);
    return promise.then((data) => CreatePageProcessOutputResponse.decode(_m0.Reader.create(data)));
  }

  DeletePageProcessOutput(request: DeletePageProcessOutputRequest): Promise<DeletePageProcessOutputResponse> {
    const data = DeletePageProcessOutputRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeletePageProcessOutput", data);
    return promise.then((data) => DeletePageProcessOutputResponse.decode(_m0.Reader.create(data)));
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
