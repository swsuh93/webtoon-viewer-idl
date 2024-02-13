/* eslint-disable */
import * as _m0 from "protobufjs/minimal";
import Long = require("long");

export interface PublishLink {
  id: bigint;
  /** 생성된 공유 링크 ex) https://xxx.xxx/published/{:publish-link-id} */
  link: string;
  /** 만료 되는 일자 */
  expireTime: string;
}

export interface CreatePublishLinkRequest {
  /** 공유 할 회차의 공정 id */
  episodeProcessId: bigint;
  /** 공유 할 링크의 비밀번호 */
  password: string;
  /** 공유 링크 대상 */
  recipient: string;
}

export interface CreatePublishLinkResponse {
  publishLink:
    | PublishLink
    | undefined;
  /** 설정 된 비밀번호(유저 확인용) */
  password: string;
}

export interface ListPublishLinkImagesRequest {
  /** 공유 받은 publish link id (파라미터) */
  publishLinkId: bigint;
}

export interface ListPublishLinkImagesResponse {
  /** 공유 된 공정 이름 */
  processName: string;
  /** 공유 된 공정 이미지 리스트 */
  outputImages: string[];
}

export interface LoginPublishLinkRequest {
  /** 공유 받은 publish link id (파라미터) */
  publishLinkId: bigint;
  /** 공유 링크 비밀번호 */
  password: string;
}

export interface LoginPublishLinkResponse {
  publishLinkToken: string;
}

export interface GetPublishLinkRequest {
  /** 공유 받은 publish link id (파라미터) */
  publishLinkId: bigint;
}

function createBasePublishLink(): PublishLink {
  return { id: BigInt("0"), link: "", expireTime: "" };
}

export const PublishLink = {
  encode(message: PublishLink, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== BigInt("0")) {
      if (BigInt.asIntN(64, message.id) !== message.id) {
        throw new globalThis.Error("value provided for field message.id of type int64 too large");
      }
      writer.uint32(8).int64(message.id.toString());
    }
    if (message.link !== "") {
      writer.uint32(18).string(message.link);
    }
    if (message.expireTime !== "") {
      writer.uint32(26).string(message.expireTime);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): PublishLink {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBasePublishLink();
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

          message.link = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.expireTime = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): PublishLink {
    return {
      id: isSet(object.id) ? BigInt(object.id) : BigInt("0"),
      link: isSet(object.link) ? globalThis.String(object.link) : "",
      expireTime: isSet(object.expireTime) ? globalThis.String(object.expireTime) : "",
    };
  },

  toJSON(message: PublishLink): unknown {
    const obj: any = {};
    if (message.id !== BigInt("0")) {
      obj.id = message.id.toString();
    }
    if (message.link !== "") {
      obj.link = message.link;
    }
    if (message.expireTime !== "") {
      obj.expireTime = message.expireTime;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PublishLink>, I>>(base?: I): PublishLink {
    return PublishLink.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PublishLink>, I>>(object: I): PublishLink {
    const message = createBasePublishLink();
    message.id = object.id ?? BigInt("0");
    message.link = object.link ?? "";
    message.expireTime = object.expireTime ?? "";
    return message;
  },
};

function createBaseCreatePublishLinkRequest(): CreatePublishLinkRequest {
  return { episodeProcessId: BigInt("0"), password: "", recipient: "" };
}

export const CreatePublishLinkRequest = {
  encode(message: CreatePublishLinkRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeProcessId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.episodeProcessId) !== message.episodeProcessId) {
        throw new globalThis.Error("value provided for field message.episodeProcessId of type int64 too large");
      }
      writer.uint32(8).int64(message.episodeProcessId.toString());
    }
    if (message.password !== "") {
      writer.uint32(18).string(message.password);
    }
    if (message.recipient !== "") {
      writer.uint32(26).string(message.recipient);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreatePublishLinkRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreatePublishLinkRequest();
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

          message.password = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.recipient = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreatePublishLinkRequest {
    return {
      episodeProcessId: isSet(object.episodeProcessId) ? BigInt(object.episodeProcessId) : BigInt("0"),
      password: isSet(object.password) ? globalThis.String(object.password) : "",
      recipient: isSet(object.recipient) ? globalThis.String(object.recipient) : "",
    };
  },

  toJSON(message: CreatePublishLinkRequest): unknown {
    const obj: any = {};
    if (message.episodeProcessId !== BigInt("0")) {
      obj.episodeProcessId = message.episodeProcessId.toString();
    }
    if (message.password !== "") {
      obj.password = message.password;
    }
    if (message.recipient !== "") {
      obj.recipient = message.recipient;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreatePublishLinkRequest>, I>>(base?: I): CreatePublishLinkRequest {
    return CreatePublishLinkRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreatePublishLinkRequest>, I>>(object: I): CreatePublishLinkRequest {
    const message = createBaseCreatePublishLinkRequest();
    message.episodeProcessId = object.episodeProcessId ?? BigInt("0");
    message.password = object.password ?? "";
    message.recipient = object.recipient ?? "";
    return message;
  },
};

function createBaseCreatePublishLinkResponse(): CreatePublishLinkResponse {
  return { publishLink: undefined, password: "" };
}

export const CreatePublishLinkResponse = {
  encode(message: CreatePublishLinkResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.publishLink !== undefined) {
      PublishLink.encode(message.publishLink, writer.uint32(10).fork()).ldelim();
    }
    if (message.password !== "") {
      writer.uint32(18).string(message.password);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreatePublishLinkResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreatePublishLinkResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.publishLink = PublishLink.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.password = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreatePublishLinkResponse {
    return {
      publishLink: isSet(object.publishLink) ? PublishLink.fromJSON(object.publishLink) : undefined,
      password: isSet(object.password) ? globalThis.String(object.password) : "",
    };
  },

  toJSON(message: CreatePublishLinkResponse): unknown {
    const obj: any = {};
    if (message.publishLink !== undefined) {
      obj.publishLink = PublishLink.toJSON(message.publishLink);
    }
    if (message.password !== "") {
      obj.password = message.password;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreatePublishLinkResponse>, I>>(base?: I): CreatePublishLinkResponse {
    return CreatePublishLinkResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreatePublishLinkResponse>, I>>(object: I): CreatePublishLinkResponse {
    const message = createBaseCreatePublishLinkResponse();
    message.publishLink = (object.publishLink !== undefined && object.publishLink !== null)
      ? PublishLink.fromPartial(object.publishLink)
      : undefined;
    message.password = object.password ?? "";
    return message;
  },
};

function createBaseListPublishLinkImagesRequest(): ListPublishLinkImagesRequest {
  return { publishLinkId: BigInt("0") };
}

export const ListPublishLinkImagesRequest = {
  encode(message: ListPublishLinkImagesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.publishLinkId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.publishLinkId) !== message.publishLinkId) {
        throw new globalThis.Error("value provided for field message.publishLinkId of type int64 too large");
      }
      writer.uint32(8).int64(message.publishLinkId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPublishLinkImagesRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPublishLinkImagesRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.publishLinkId = longToBigint(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListPublishLinkImagesRequest {
    return { publishLinkId: isSet(object.publishLinkId) ? BigInt(object.publishLinkId) : BigInt("0") };
  },

  toJSON(message: ListPublishLinkImagesRequest): unknown {
    const obj: any = {};
    if (message.publishLinkId !== BigInt("0")) {
      obj.publishLinkId = message.publishLinkId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPublishLinkImagesRequest>, I>>(base?: I): ListPublishLinkImagesRequest {
    return ListPublishLinkImagesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPublishLinkImagesRequest>, I>>(object: I): ListPublishLinkImagesRequest {
    const message = createBaseListPublishLinkImagesRequest();
    message.publishLinkId = object.publishLinkId ?? BigInt("0");
    return message;
  },
};

function createBaseListPublishLinkImagesResponse(): ListPublishLinkImagesResponse {
  return { processName: "", outputImages: [] };
}

export const ListPublishLinkImagesResponse = {
  encode(message: ListPublishLinkImagesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.processName !== "") {
      writer.uint32(10).string(message.processName);
    }
    for (const v of message.outputImages) {
      writer.uint32(18).string(v!);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPublishLinkImagesResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPublishLinkImagesResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.processName = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.outputImages.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListPublishLinkImagesResponse {
    return {
      processName: isSet(object.processName) ? globalThis.String(object.processName) : "",
      outputImages: globalThis.Array.isArray(object?.outputImages)
        ? object.outputImages.map((e: any) => globalThis.String(e))
        : [],
    };
  },

  toJSON(message: ListPublishLinkImagesResponse): unknown {
    const obj: any = {};
    if (message.processName !== "") {
      obj.processName = message.processName;
    }
    if (message.outputImages?.length) {
      obj.outputImages = message.outputImages;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPublishLinkImagesResponse>, I>>(base?: I): ListPublishLinkImagesResponse {
    return ListPublishLinkImagesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPublishLinkImagesResponse>, I>>(
    object: I,
  ): ListPublishLinkImagesResponse {
    const message = createBaseListPublishLinkImagesResponse();
    message.processName = object.processName ?? "";
    message.outputImages = object.outputImages?.map((e) => e) || [];
    return message;
  },
};

function createBaseLoginPublishLinkRequest(): LoginPublishLinkRequest {
  return { publishLinkId: BigInt("0"), password: "" };
}

export const LoginPublishLinkRequest = {
  encode(message: LoginPublishLinkRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.publishLinkId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.publishLinkId) !== message.publishLinkId) {
        throw new globalThis.Error("value provided for field message.publishLinkId of type int64 too large");
      }
      writer.uint32(8).int64(message.publishLinkId.toString());
    }
    if (message.password !== "") {
      writer.uint32(18).string(message.password);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): LoginPublishLinkRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseLoginPublishLinkRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.publishLinkId = longToBigint(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.password = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): LoginPublishLinkRequest {
    return {
      publishLinkId: isSet(object.publishLinkId) ? BigInt(object.publishLinkId) : BigInt("0"),
      password: isSet(object.password) ? globalThis.String(object.password) : "",
    };
  },

  toJSON(message: LoginPublishLinkRequest): unknown {
    const obj: any = {};
    if (message.publishLinkId !== BigInt("0")) {
      obj.publishLinkId = message.publishLinkId.toString();
    }
    if (message.password !== "") {
      obj.password = message.password;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<LoginPublishLinkRequest>, I>>(base?: I): LoginPublishLinkRequest {
    return LoginPublishLinkRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<LoginPublishLinkRequest>, I>>(object: I): LoginPublishLinkRequest {
    const message = createBaseLoginPublishLinkRequest();
    message.publishLinkId = object.publishLinkId ?? BigInt("0");
    message.password = object.password ?? "";
    return message;
  },
};

function createBaseLoginPublishLinkResponse(): LoginPublishLinkResponse {
  return { publishLinkToken: "" };
}

export const LoginPublishLinkResponse = {
  encode(message: LoginPublishLinkResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.publishLinkToken !== "") {
      writer.uint32(10).string(message.publishLinkToken);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): LoginPublishLinkResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseLoginPublishLinkResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.publishLinkToken = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): LoginPublishLinkResponse {
    return { publishLinkToken: isSet(object.publishLinkToken) ? globalThis.String(object.publishLinkToken) : "" };
  },

  toJSON(message: LoginPublishLinkResponse): unknown {
    const obj: any = {};
    if (message.publishLinkToken !== "") {
      obj.publishLinkToken = message.publishLinkToken;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<LoginPublishLinkResponse>, I>>(base?: I): LoginPublishLinkResponse {
    return LoginPublishLinkResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<LoginPublishLinkResponse>, I>>(object: I): LoginPublishLinkResponse {
    const message = createBaseLoginPublishLinkResponse();
    message.publishLinkToken = object.publishLinkToken ?? "";
    return message;
  },
};

function createBaseGetPublishLinkRequest(): GetPublishLinkRequest {
  return { publishLinkId: BigInt("0") };
}

export const GetPublishLinkRequest = {
  encode(message: GetPublishLinkRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.publishLinkId !== BigInt("0")) {
      if (BigInt.asIntN(64, message.publishLinkId) !== message.publishLinkId) {
        throw new globalThis.Error("value provided for field message.publishLinkId of type int64 too large");
      }
      writer.uint32(8).int64(message.publishLinkId.toString());
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetPublishLinkRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetPublishLinkRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.publishLinkId = longToBigint(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetPublishLinkRequest {
    return { publishLinkId: isSet(object.publishLinkId) ? BigInt(object.publishLinkId) : BigInt("0") };
  },

  toJSON(message: GetPublishLinkRequest): unknown {
    const obj: any = {};
    if (message.publishLinkId !== BigInt("0")) {
      obj.publishLinkId = message.publishLinkId.toString();
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetPublishLinkRequest>, I>>(base?: I): GetPublishLinkRequest {
    return GetPublishLinkRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetPublishLinkRequest>, I>>(object: I): GetPublishLinkRequest {
    const message = createBaseGetPublishLinkRequest();
    message.publishLinkId = object.publishLinkId ?? BigInt("0");
    return message;
  },
};

export interface PublishLinkService {
  CreatePublishLink(request: CreatePublishLinkRequest): Promise<PublishLink>;
  GetPublishLink(request: GetPublishLinkRequest): Promise<PublishLink>;
  ListPublishLinkImages(request: ListPublishLinkImagesRequest): Promise<ListPublishLinkImagesResponse>;
  LoginPublishLink(request: LoginPublishLinkRequest): Promise<LoginPublishLinkResponse>;
}

export const PublishLinkServiceServiceName = "webtoon_viewer.rpc.v1.PublishLinkService";
export class PublishLinkServiceClientImpl implements PublishLinkService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || PublishLinkServiceServiceName;
    this.rpc = rpc;
    this.CreatePublishLink = this.CreatePublishLink.bind(this);
    this.GetPublishLink = this.GetPublishLink.bind(this);
    this.ListPublishLinkImages = this.ListPublishLinkImages.bind(this);
    this.LoginPublishLink = this.LoginPublishLink.bind(this);
  }
  CreatePublishLink(request: CreatePublishLinkRequest): Promise<PublishLink> {
    const data = CreatePublishLinkRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreatePublishLink", data);
    return promise.then((data) => PublishLink.decode(_m0.Reader.create(data)));
  }

  GetPublishLink(request: GetPublishLinkRequest): Promise<PublishLink> {
    const data = GetPublishLinkRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetPublishLink", data);
    return promise.then((data) => PublishLink.decode(_m0.Reader.create(data)));
  }

  ListPublishLinkImages(request: ListPublishLinkImagesRequest): Promise<ListPublishLinkImagesResponse> {
    const data = ListPublishLinkImagesRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListPublishLinkImages", data);
    return promise.then((data) => ListPublishLinkImagesResponse.decode(_m0.Reader.create(data)));
  }

  LoginPublishLink(request: LoginPublishLinkRequest): Promise<LoginPublishLinkResponse> {
    const data = LoginPublishLinkRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "LoginPublishLink", data);
    return promise.then((data) => LoginPublishLinkResponse.decode(_m0.Reader.create(data)));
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
