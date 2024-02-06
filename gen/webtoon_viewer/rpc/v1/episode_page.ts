/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import { Timestamp } from "../../../google/protobuf/timestamp";
import { Status, statusFromJSON, statusToJSON } from "./enum";
import Long = require("long");

export interface GetEpisodePageProcessOutputRequest {
  /** 요청하는 페이지 ID (파라미터) */
  episodePageId: string;
  /** 요청하는 공정 ID (파라미터) */
  episodeProcessId: string;
  /** 요청할 페이지-공정 버전 (쿼리) */
  version?: string | undefined;
}

export interface GetEpisodePageProcessOutputResponse {
  /** 페이지-공정 ID */
  pageProcessId: bigint;
  /** 페이지-공정 상태 */
  status: Status;
  /** 페이지-공정 이미지 */
  pageProcessOutputSpec: GetEpisodePageProcessOutputResponsePageProcessOutputSpec | undefined;
}

export interface GetEpisodePageProcessOutputResponseOutputReactionSpec {
  /** 리액션 ID */
  outputReactionId: bigint;
  /** 리액션 타입 */
  reaction: number;
  /** 리액션한 유저 닉네임 */
  nickname: string;
  /** 리액션 시간 */
  updateTime: Date | undefined;
}

export interface GetEpisodePageProcessOutputResponsePageProcessOutputSpec {
  /** 페이지-공정-아웃풋 ID */
  pageProcessOutputId: bigint;
  /** 요청한 이미지 버전 */
  version: number;
  /** 이미지 key & url */
  outputImage: string;
  /** 해당 페이지-공정-아웃풋에 대한 리액션 정보 */
  reactions: GetEpisodePageProcessOutputResponseOutputReactionSpec[];
}

export interface DeleteEpisodePageRequest {
  /** 삭제할 회차-페이지 ID */
  episodePageId: string;
}

export interface DeleteEpisodePageResponse {
  done: string;
}

export interface UpdateEpisodePageRequest {
  /** 업데이트 할 회차-페이지 ID */
  episodePageId: string;
  /** 상태 업데이트 (optional) */
  status?:
    | number
    | undefined;
  /** 순서 업데이트 (optional) */
  rating?: number | undefined;
}

export interface UpdateEpisodePageResponse {
  /** 업데이트 된 회차-페이지 ID */
  episodePageId: string;
  /** 업데이트 된 회차-페이지 상태 */
  status?:
    | number
    | undefined;
  /** 업데이트 된 회차-페이지 순서 */
  rating?: number | undefined;
}

/**
 * Thumbnail(이미지)의 경우 multi/form-data를 통해 전송
 * 아래의 형태로 전송 됩니다.
 */
export interface CreateEpisodePageProcessRequest {
  /** 페이지-페이지 ID (파라미터) */
  episodePageId: string;
  /** 페이지-공정 ID (파라미터) */
  episodeProcessId: string;
  image: Uint8Array;
}

export interface CreateEpisodePageProcessResponse {
  /** 생성된 페이지-공정 ID */
  pageProcessId: bigint;
  /** 생성된 페이지-공정 버전 */
  version: number;
}

export interface DeleteEpisodePageProcessOutputRequest {
  /** 삭제할 페이지-공정 ID (파라미터) */
  episodePageId: string;
  /** 삭제할 페이지-공정 버전 (파라미터) */
  episodeProcessId: string;
  /** 삭제할 페이지-공정 버전 (파라미터) */
  version: string;
}

export interface DeleteEpisodePageProcessOutputResponse {
  done: string;
}

function createBaseGetEpisodePageProcessOutputRequest(): GetEpisodePageProcessOutputRequest {
  return { episodePageId: "", episodeProcessId: "", version: undefined };
}

export const GetEpisodePageProcessOutputRequest = {
  encode(message: GetEpisodePageProcessOutputRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== "") {
      writer.uint32(10).string(message.episodePageId);
    }
    if (message.episodeProcessId !== "") {
      writer.uint32(18).string(message.episodeProcessId);
    }
    if (message.version !== undefined) {
      writer.uint32(26).string(message.version);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetEpisodePageProcessOutputRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetEpisodePageProcessOutputRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.episodePageId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.episodeProcessId = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.version = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetEpisodePageProcessOutputRequest {
    return {
      episodePageId: isSet(object.episodePageId) ? globalThis.String(object.episodePageId) : "",
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.String(object.episodeProcessId) : "",
      version: isSet(object.version) ? globalThis.String(object.version) : undefined,
    };
  },

  toJSON(message: GetEpisodePageProcessOutputRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== "") {
      obj.episodePageId = message.episodePageId;
    }
    if (message.episodeProcessId !== "") {
      obj.episodeProcessId = message.episodeProcessId;
    }
    if (message.version !== undefined) {
      obj.version = message.version;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodePageProcessOutputRequest>, I>>(
    base?: I,
  ): GetEpisodePageProcessOutputRequest {
    return GetEpisodePageProcessOutputRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodePageProcessOutputRequest>, I>>(
    object: I,
  ): GetEpisodePageProcessOutputRequest {
    const message = createBaseGetEpisodePageProcessOutputRequest();
    message.episodePageId = object.episodePageId ?? "";
    message.episodeProcessId = object.episodeProcessId ?? "";
    message.version = object.version ?? undefined;
    return message;
  },
};

function createBaseGetEpisodePageProcessOutputResponse(): GetEpisodePageProcessOutputResponse {
  return { pageProcessId: BigInt("0"), status: 0, pageProcessOutputSpec: undefined };
}

export const GetEpisodePageProcessOutputResponse = {
  encode(message: GetEpisodePageProcessOutputResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.pageProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.pageProcessId) !== message.pageProcessId) {
        throw new globalThis.Error("value provided for field message.pageProcessId of type int64 too large");
      }
      writer.uint32(8).int64(message.pageProcessId.toString());
    }
    if (message.status !== 0) {
      writer.uint32(16).int32(message.status);
    }
    if (message.pageProcessOutputSpec !== undefined) {
      GetEpisodePageProcessOutputResponsePageProcessOutputSpec.encode(
        message.pageProcessOutputSpec,
        writer.uint32(26).fork(),
      ).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetEpisodePageProcessOutputResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetEpisodePageProcessOutputResponse();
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

          message.pageProcessOutputSpec = GetEpisodePageProcessOutputResponsePageProcessOutputSpec.decode(
            reader,
            reader.uint32(),
          );
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetEpisodePageProcessOutputResponse {
    return {
      pageProcessId: isSet(object.pageProcessId) ? BigInt(object.pageProcessId) : BigInt("0"),
      status: isSet(object.status) ? statusFromJSON(object.status) : 0,
      pageProcessOutputSpec: isSet(object.pageProcessOutputSpec)
        ? GetEpisodePageProcessOutputResponsePageProcessOutputSpec.fromJSON(object.pageProcessOutputSpec)
        : undefined,
    };
  },

  toJSON(message: GetEpisodePageProcessOutputResponse): unknown {
    const obj: any = {};
    if (message.pageProcessId !== BigInt("0")) {
      obj.pageProcessId = message.pageProcessId.toString();
    }
    if (message.status !== 0) {
      obj.status = statusToJSON(message.status);
    }
    if (message.pageProcessOutputSpec !== undefined) {
      obj.pageProcessOutputSpec = GetEpisodePageProcessOutputResponsePageProcessOutputSpec.toJSON(
        message.pageProcessOutputSpec,
      );
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodePageProcessOutputResponse>, I>>(
    base?: I,
  ): GetEpisodePageProcessOutputResponse {
    return GetEpisodePageProcessOutputResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodePageProcessOutputResponse>, I>>(
    object: I,
  ): GetEpisodePageProcessOutputResponse {
    const message = createBaseGetEpisodePageProcessOutputResponse();
    message.pageProcessId = object.pageProcessId ?? BigInt("0");
    message.status = object.status ?? 0;
    message.pageProcessOutputSpec =
      (object.pageProcessOutputSpec !== undefined && object.pageProcessOutputSpec !== null)
        ? GetEpisodePageProcessOutputResponsePageProcessOutputSpec.fromPartial(object.pageProcessOutputSpec)
        : undefined;
    return message;
  },
};

function createBaseGetEpisodePageProcessOutputResponseOutputReactionSpec(): GetEpisodePageProcessOutputResponseOutputReactionSpec {
  return { outputReactionId: BigInt("0"), reaction: 0, nickname: "", updateTime: undefined };
}

export const GetEpisodePageProcessOutputResponseOutputReactionSpec = {
  encode(
    message: GetEpisodePageProcessOutputResponseOutputReactionSpec,
    writer: _m0.Writer = _m0.Writer.create(),
  ): _m0.Writer {
    if (message.outputReactionId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.outputReactionId) !== message.outputReactionId) {
        throw new globalThis.Error("value provided for field message.outputReactionId of type int64 too large");
      }
      writer.uint32(8).int64(message.outputReactionId.toString());
    }
    if (message.reaction !== 0) {
      writer.uint32(16).int32(message.reaction);
    }
    if (message.nickname !== "") {
      writer.uint32(26).string(message.nickname);
    }
    if (message.updateTime !== undefined) {
      Timestamp.encode(toTimestamp(message.updateTime), writer.uint32(34).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetEpisodePageProcessOutputResponseOutputReactionSpec {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetEpisodePageProcessOutputResponseOutputReactionSpec();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.outputReactionId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.reaction = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.nickname = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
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

  fromJSON(object: any): GetEpisodePageProcessOutputResponseOutputReactionSpec {
    return {
      outputReactionId: isSet(object.outputReactionId) ? BigInt(object.outputReactionId) : BigInt("0"),
      reaction: isSet(object.reaction) ? globalThis.Number(object.reaction) : 0,
      nickname: isSet(object.nickname) ? globalThis.String(object.nickname) : "",
      updateTime: isSet(object.updateTime) ? fromJsonTimestamp(object.updateTime) : undefined,
    };
  },

  toJSON(message: GetEpisodePageProcessOutputResponseOutputReactionSpec): unknown {
    const obj: any = {};
    if (message.outputReactionId !== BigInt("0")) {
      obj.outputReactionId = message.outputReactionId.toString();
    }
    if (message.reaction !== 0) {
      obj.reaction = Math.round(message.reaction);
    }
    if (message.nickname !== "") {
      obj.nickname = message.nickname;
    }
    if (message.updateTime !== undefined) {
      obj.updateTime = message.updateTime.toISOString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodePageProcessOutputResponseOutputReactionSpec>, I>>(
    base?: I,
  ): GetEpisodePageProcessOutputResponseOutputReactionSpec {
    return GetEpisodePageProcessOutputResponseOutputReactionSpec.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodePageProcessOutputResponseOutputReactionSpec>, I>>(
    object: I,
  ): GetEpisodePageProcessOutputResponseOutputReactionSpec {
    const message = createBaseGetEpisodePageProcessOutputResponseOutputReactionSpec();
    message.outputReactionId = object.outputReactionId ?? BigInt("0");
    message.reaction = object.reaction ?? 0;
    message.nickname = object.nickname ?? "";
    message.updateTime = object.updateTime ?? undefined;
    return message;
  },
};

function createBaseGetEpisodePageProcessOutputResponsePageProcessOutputSpec(): GetEpisodePageProcessOutputResponsePageProcessOutputSpec {
  return { pageProcessOutputId: BigInt("0"), version: 0, outputImage: "", reactions: [] };
}

export const GetEpisodePageProcessOutputResponsePageProcessOutputSpec = {
  encode(
    message: GetEpisodePageProcessOutputResponsePageProcessOutputSpec,
    writer: _m0.Writer = _m0.Writer.create(),
  ): _m0.Writer {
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
    for (const v of message.reactions) {
      GetEpisodePageProcessOutputResponseOutputReactionSpec.encode(v!, writer.uint32(34).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetEpisodePageProcessOutputResponsePageProcessOutputSpec {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetEpisodePageProcessOutputResponsePageProcessOutputSpec();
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
          if (tag !== 34) {
            break;
          }

          message.reactions.push(GetEpisodePageProcessOutputResponseOutputReactionSpec.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetEpisodePageProcessOutputResponsePageProcessOutputSpec {
    return {
      pageProcessOutputId: isSet(object.pageProcessOutputId) ? BigInt(object.pageProcessOutputId) : BigInt("0"),
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
      outputImage: isSet(object.outputImage) ? globalThis.String(object.outputImage) : "",
      reactions: globalThis.Array.isArray(object?.reactions)
        ? object.reactions.map((e: any) => GetEpisodePageProcessOutputResponseOutputReactionSpec.fromJSON(e))
        : [],
    };
  },

  toJSON(message: GetEpisodePageProcessOutputResponsePageProcessOutputSpec): unknown {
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
    if (message.reactions?.length) {
      obj.reactions = message.reactions.map((e) => GetEpisodePageProcessOutputResponseOutputReactionSpec.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetEpisodePageProcessOutputResponsePageProcessOutputSpec>, I>>(
    base?: I,
  ): GetEpisodePageProcessOutputResponsePageProcessOutputSpec {
    return GetEpisodePageProcessOutputResponsePageProcessOutputSpec.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetEpisodePageProcessOutputResponsePageProcessOutputSpec>, I>>(
    object: I,
  ): GetEpisodePageProcessOutputResponsePageProcessOutputSpec {
    const message = createBaseGetEpisodePageProcessOutputResponsePageProcessOutputSpec();
    message.pageProcessOutputId = object.pageProcessOutputId ?? BigInt("0");
    message.version = object.version ?? 0;
    message.outputImage = object.outputImage ?? "";
    message.reactions =
      object.reactions?.map((e) => GetEpisodePageProcessOutputResponseOutputReactionSpec.fromPartial(e)) || [];
    return message;
  },
};

function createBaseDeleteEpisodePageRequest(): DeleteEpisodePageRequest {
  return { episodePageId: "" };
}

export const DeleteEpisodePageRequest = {
  encode(message: DeleteEpisodePageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== "") {
      writer.uint32(10).string(message.episodePageId);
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
          if (tag !== 10) {
            break;
          }

          message.episodePageId = reader.string();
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
    return { episodePageId: isSet(object.episodePageId) ? globalThis.String(object.episodePageId) : "" };
  },

  toJSON(message: DeleteEpisodePageRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== "") {
      obj.episodePageId = message.episodePageId;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteEpisodePageRequest>, I>>(base?: I): DeleteEpisodePageRequest {
    return DeleteEpisodePageRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteEpisodePageRequest>, I>>(object: I): DeleteEpisodePageRequest {
    const message = createBaseDeleteEpisodePageRequest();
    message.episodePageId = object.episodePageId ?? "";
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
  return { episodePageId: "", status: undefined, rating: undefined };
}

export const UpdateEpisodePageRequest = {
  encode(message: UpdateEpisodePageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== "") {
      writer.uint32(10).string(message.episodePageId);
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
          if (tag !== 10) {
            break;
          }

          message.episodePageId = reader.string();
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
      episodePageId: isSet(object.episodePageId) ? globalThis.String(object.episodePageId) : "",
      status: isSet(object.status) ? globalThis.Number(object.status) : undefined,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : undefined,
    };
  },

  toJSON(message: UpdateEpisodePageRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== "") {
      obj.episodePageId = message.episodePageId;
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
    message.episodePageId = object.episodePageId ?? "";
    message.status = object.status ?? undefined;
    message.rating = object.rating ?? undefined;
    return message;
  },
};

function createBaseUpdateEpisodePageResponse(): UpdateEpisodePageResponse {
  return { episodePageId: "", status: undefined, rating: undefined };
}

export const UpdateEpisodePageResponse = {
  encode(message: UpdateEpisodePageResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== "") {
      writer.uint32(10).string(message.episodePageId);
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
          if (tag !== 10) {
            break;
          }

          message.episodePageId = reader.string();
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
      episodePageId: isSet(object.episodePageId) ? globalThis.String(object.episodePageId) : "",
      status: isSet(object.status) ? globalThis.Number(object.status) : undefined,
      rating: isSet(object.rating) ? globalThis.Number(object.rating) : undefined,
    };
  },

  toJSON(message: UpdateEpisodePageResponse): unknown {
    const obj: any = {};
    if (message.episodePageId !== "") {
      obj.episodePageId = message.episodePageId;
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
    message.episodePageId = object.episodePageId ?? "";
    message.status = object.status ?? undefined;
    message.rating = object.rating ?? undefined;
    return message;
  },
};

function createBaseCreateEpisodePageProcessRequest(): CreateEpisodePageProcessRequest {
  return { episodePageId: "", episodeProcessId: "", image: new Uint8Array(0) };
}

export const CreateEpisodePageProcessRequest = {
  encode(message: CreateEpisodePageProcessRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== "") {
      writer.uint32(10).string(message.episodePageId);
    }
    if (message.episodeProcessId !== "") {
      writer.uint32(18).string(message.episodeProcessId);
    }
    if (message.image.length !== 0) {
      writer.uint32(26).bytes(message.image);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateEpisodePageProcessRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateEpisodePageProcessRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.episodePageId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.episodeProcessId = reader.string();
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

  fromJSON(object: any): CreateEpisodePageProcessRequest {
    return {
      episodePageId: isSet(object.episodePageId) ? globalThis.String(object.episodePageId) : "",
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.String(object.episodeProcessId) : "",
      image: isSet(object.image) ? bytesFromBase64(object.image) : new Uint8Array(0),
    };
  },

  toJSON(message: CreateEpisodePageProcessRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== "") {
      obj.episodePageId = message.episodePageId;
    }
    if (message.episodeProcessId !== "") {
      obj.episodeProcessId = message.episodeProcessId;
    }
    if (message.image.length !== 0) {
      obj.image = base64FromBytes(message.image);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateEpisodePageProcessRequest>, I>>(base?: I): CreateEpisodePageProcessRequest {
    return CreateEpisodePageProcessRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateEpisodePageProcessRequest>, I>>(
    object: I,
  ): CreateEpisodePageProcessRequest {
    const message = createBaseCreateEpisodePageProcessRequest();
    message.episodePageId = object.episodePageId ?? "";
    message.episodeProcessId = object.episodeProcessId ?? "";
    message.image = object.image ?? new Uint8Array(0);
    return message;
  },
};

function createBaseCreateEpisodePageProcessResponse(): CreateEpisodePageProcessResponse {
  return { pageProcessId: BigInt("0"), version: 0 };
}

export const CreateEpisodePageProcessResponse = {
  encode(message: CreateEpisodePageProcessResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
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

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateEpisodePageProcessResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateEpisodePageProcessResponse();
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

  fromJSON(object: any): CreateEpisodePageProcessResponse {
    return {
      pageProcessId: isSet(object.pageProcessId) ? BigInt(object.pageProcessId) : BigInt("0"),
      version: isSet(object.version) ? globalThis.Number(object.version) : 0,
    };
  },

  toJSON(message: CreateEpisodePageProcessResponse): unknown {
    const obj: any = {};
    if (message.pageProcessId !== BigInt("0")) {
      obj.pageProcessId = message.pageProcessId.toString();
    }
    if (message.version !== 0) {
      obj.version = Math.round(message.version);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateEpisodePageProcessResponse>, I>>(
    base?: I,
  ): CreateEpisodePageProcessResponse {
    return CreateEpisodePageProcessResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateEpisodePageProcessResponse>, I>>(
    object: I,
  ): CreateEpisodePageProcessResponse {
    const message = createBaseCreateEpisodePageProcessResponse();
    message.pageProcessId = object.pageProcessId ?? BigInt("0");
    message.version = object.version ?? 0;
    return message;
  },
};

function createBaseDeleteEpisodePageProcessOutputRequest(): DeleteEpisodePageProcessOutputRequest {
  return { episodePageId: "", episodeProcessId: "", version: "" };
}

export const DeleteEpisodePageProcessOutputRequest = {
  encode(message: DeleteEpisodePageProcessOutputRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodePageId !== "") {
      writer.uint32(10).string(message.episodePageId);
    }
    if (message.episodeProcessId !== "") {
      writer.uint32(18).string(message.episodeProcessId);
    }
    if (message.version !== "") {
      writer.uint32(26).string(message.version);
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
          if (tag !== 10) {
            break;
          }

          message.episodePageId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.episodeProcessId = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.version = reader.string();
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
      episodePageId: isSet(object.episodePageId) ? globalThis.String(object.episodePageId) : "",
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.String(object.episodeProcessId) : "",
      version: isSet(object.version) ? globalThis.String(object.version) : "",
    };
  },

  toJSON(message: DeleteEpisodePageProcessOutputRequest): unknown {
    const obj: any = {};
    if (message.episodePageId !== "") {
      obj.episodePageId = message.episodePageId;
    }
    if (message.episodeProcessId !== "") {
      obj.episodeProcessId = message.episodeProcessId;
    }
    if (message.version !== "") {
      obj.version = message.version;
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
    message.episodePageId = object.episodePageId ?? "";
    message.episodeProcessId = object.episodeProcessId ?? "";
    message.version = object.version ?? "";
    return message;
  },
};

function createBaseDeleteEpisodePageProcessOutputResponse(): DeleteEpisodePageProcessOutputResponse {
  return { done: "" };
}

export const DeleteEpisodePageProcessOutputResponse = {
  encode(message: DeleteEpisodePageProcessOutputResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.done !== "") {
      writer.uint32(10).string(message.done);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeleteEpisodePageProcessOutputResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeleteEpisodePageProcessOutputResponse();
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

  fromJSON(object: any): DeleteEpisodePageProcessOutputResponse {
    return { done: isSet(object.done) ? globalThis.String(object.done) : "" };
  },

  toJSON(message: DeleteEpisodePageProcessOutputResponse): unknown {
    const obj: any = {};
    if (message.done !== "") {
      obj.done = message.done;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteEpisodePageProcessOutputResponse>, I>>(
    base?: I,
  ): DeleteEpisodePageProcessOutputResponse {
    return DeleteEpisodePageProcessOutputResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteEpisodePageProcessOutputResponse>, I>>(
    object: I,
  ): DeleteEpisodePageProcessOutputResponse {
    const message = createBaseDeleteEpisodePageProcessOutputResponse();
    message.done = object.done ?? "";
    return message;
  },
};

export interface EpisodePageService {
  /** 페이지-공정 단일 조회 */
  GetEpisodeProcessOutput(request: GetEpisodePageProcessOutputRequest): Promise<GetEpisodePageProcessOutputResponse>;
  /** 페이지-공정-아웃풋 삭제 */
  DeleteEpisodePageProcessOutput(
    request: DeleteEpisodePageProcessOutputRequest,
  ): Promise<DeleteEpisodePageProcessOutputResponse>;
  /** 페이지-공정 생성 */
  CreatePageProcess(request: CreateEpisodePageProcessRequest): Promise<CreateEpisodePageProcessResponse>;
  /** 페이지 삭제 */
  DeleteEpisodePage(request: DeleteEpisodePageRequest): Promise<DeleteEpisodePageResponse>;
  /** 페이지 수정 */
  UpdateEpisodePage(request: UpdateEpisodePageRequest): Promise<UpdateEpisodePageResponse>;
}

export const EpisodePageServiceServiceName = "webtoon_viewer.rpc.v1.EpisodePageService";
export class EpisodePageServiceClientImpl implements EpisodePageService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || EpisodePageServiceServiceName;
    this.rpc = rpc;
    this.GetEpisodeProcessOutput = this.GetEpisodeProcessOutput.bind(this);
    this.DeleteEpisodePageProcessOutput = this.DeleteEpisodePageProcessOutput.bind(this);
    this.CreatePageProcess = this.CreatePageProcess.bind(this);
    this.DeleteEpisodePage = this.DeleteEpisodePage.bind(this);
    this.UpdateEpisodePage = this.UpdateEpisodePage.bind(this);
  }
  GetEpisodeProcessOutput(request: GetEpisodePageProcessOutputRequest): Promise<GetEpisodePageProcessOutputResponse> {
    const data = GetEpisodePageProcessOutputRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetEpisodeProcessOutput", data);
    return promise.then((data) => GetEpisodePageProcessOutputResponse.decode(_m0.Reader.create(data)));
  }

  DeleteEpisodePageProcessOutput(
    request: DeleteEpisodePageProcessOutputRequest,
  ): Promise<DeleteEpisodePageProcessOutputResponse> {
    const data = DeleteEpisodePageProcessOutputRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeleteEpisodePageProcessOutput", data);
    return promise.then((data) => DeleteEpisodePageProcessOutputResponse.decode(_m0.Reader.create(data)));
  }

  CreatePageProcess(request: CreateEpisodePageProcessRequest): Promise<CreateEpisodePageProcessResponse> {
    const data = CreateEpisodePageProcessRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreatePageProcess", data);
    return promise.then((data) => CreateEpisodePageProcessResponse.decode(_m0.Reader.create(data)));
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
