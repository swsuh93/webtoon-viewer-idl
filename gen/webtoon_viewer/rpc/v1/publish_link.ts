/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";

export interface PublishLink {
  id: number;
  /** 만료 되는 일자 */
  expireTime: string;
  password: string;
}

export interface CreatePublishLinkRequest {
  /** 공유 할 회차의 공정 id */
  episodeProcessId: number;
  /** 공유 할 링크의 비밀번호 */
  password: string;
  /** 공유 링크 대상 */
  recipient: string;
}

export interface ListPublishLinkImagesRequest {
  /** 공유 받은 publish link id (파라미터) */
  publishLinkId: number;
}

export interface ListPublishLinkImagesResponse {
  /** 에피소드 명 */
  episodeName: string;
  /** 공유 된 공정 이름 */
  processName: string;
  /** 컷 수 */
  cutCount: number;
  /** 공유 된 공정 이미지 리스트 */
  outputImages: string[];
}

export interface LoginPublishLinkRequest {
  /** 공유 받은 publish link id (파라미터) */
  publishLinkId: number;
  /** 공유 링크 비밀번호 */
  password: string;
}

export interface LoginPublishLinkResponse {
  publishLinkToken: string;
}

function createBasePublishLink(): PublishLink {
  return { id: 0, expireTime: "", password: "" };
}

export const PublishLink = {
  encode(message: PublishLink, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.id !== 0) {
      writer.uint32(8).int64(message.id);
    }
    if (message.expireTime !== "") {
      writer.uint32(18).string(message.expireTime);
    }
    if (message.password !== "") {
      writer.uint32(26).string(message.password);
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

          message.id = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.expireTime = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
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

  fromJSON(object: any): PublishLink {
    return {
      id: isSet(object.id) ? globalThis.Number(object.id) : 0,
      expireTime: isSet(object.expireTime) ? globalThis.String(object.expireTime) : "",
      password: isSet(object.password) ? globalThis.String(object.password) : "",
    };
  },

  toJSON(message: PublishLink): unknown {
    const obj: any = {};
    if (message.id !== undefined) {
      obj.id = Math.round(message.id);
    }
    if (message.expireTime !== undefined) {
      obj.expireTime = message.expireTime;
    }
    if (message.password !== undefined) {
      obj.password = message.password;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<PublishLink>, I>>(base?: I): PublishLink {
    return PublishLink.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<PublishLink>, I>>(object: I): PublishLink {
    const message = createBasePublishLink();
    message.id = object.id ?? 0;
    message.expireTime = object.expireTime ?? "";
    message.password = object.password ?? "";
    return message;
  },
};

function createBaseCreatePublishLinkRequest(): CreatePublishLinkRequest {
  return { episodeProcessId: 0, password: "", recipient: "" };
}

export const CreatePublishLinkRequest = {
  encode(message: CreatePublishLinkRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeProcessId !== 0) {
      writer.uint32(8).int64(message.episodeProcessId);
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

          message.episodeProcessId = longToNumber(reader.int64() as Long);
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
      episodeProcessId: isSet(object.episodeProcessId) ? globalThis.Number(object.episodeProcessId) : 0,
      password: isSet(object.password) ? globalThis.String(object.password) : "",
      recipient: isSet(object.recipient) ? globalThis.String(object.recipient) : "",
    };
  },

  toJSON(message: CreatePublishLinkRequest): unknown {
    const obj: any = {};
    if (message.episodeProcessId !== undefined) {
      obj.episodeProcessId = Math.round(message.episodeProcessId);
    }
    if (message.password !== undefined) {
      obj.password = message.password;
    }
    if (message.recipient !== undefined) {
      obj.recipient = message.recipient;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreatePublishLinkRequest>, I>>(base?: I): CreatePublishLinkRequest {
    return CreatePublishLinkRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreatePublishLinkRequest>, I>>(object: I): CreatePublishLinkRequest {
    const message = createBaseCreatePublishLinkRequest();
    message.episodeProcessId = object.episodeProcessId ?? 0;
    message.password = object.password ?? "";
    message.recipient = object.recipient ?? "";
    return message;
  },
};

function createBaseListPublishLinkImagesRequest(): ListPublishLinkImagesRequest {
  return { publishLinkId: 0 };
}

export const ListPublishLinkImagesRequest = {
  encode(message: ListPublishLinkImagesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.publishLinkId !== 0) {
      writer.uint32(8).int64(message.publishLinkId);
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

          message.publishLinkId = longToNumber(reader.int64() as Long);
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
    return { publishLinkId: isSet(object.publishLinkId) ? globalThis.Number(object.publishLinkId) : 0 };
  },

  toJSON(message: ListPublishLinkImagesRequest): unknown {
    const obj: any = {};
    if (message.publishLinkId !== undefined) {
      obj.publishLinkId = Math.round(message.publishLinkId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPublishLinkImagesRequest>, I>>(base?: I): ListPublishLinkImagesRequest {
    return ListPublishLinkImagesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPublishLinkImagesRequest>, I>>(object: I): ListPublishLinkImagesRequest {
    const message = createBaseListPublishLinkImagesRequest();
    message.publishLinkId = object.publishLinkId ?? 0;
    return message;
  },
};

function createBaseListPublishLinkImagesResponse(): ListPublishLinkImagesResponse {
  return { episodeName: "", processName: "", cutCount: 0, outputImages: [] };
}

export const ListPublishLinkImagesResponse = {
  encode(message: ListPublishLinkImagesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.episodeName !== "") {
      writer.uint32(10).string(message.episodeName);
    }
    if (message.processName !== "") {
      writer.uint32(18).string(message.processName);
    }
    if (message.cutCount !== 0) {
      writer.uint32(24).int32(message.cutCount);
    }
    for (const v of message.outputImages) {
      writer.uint32(34).string(v!);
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

          message.episodeName = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.processName = reader.string();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.cutCount = reader.int32();
          continue;
        case 4:
          if (tag !== 34) {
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
      episodeName: isSet(object.episodeName) ? globalThis.String(object.episodeName) : "",
      processName: isSet(object.processName) ? globalThis.String(object.processName) : "",
      cutCount: isSet(object.cutCount) ? globalThis.Number(object.cutCount) : 0,
      outputImages: globalThis.Array.isArray(object?.outputImages)
        ? object.outputImages.map((e: any) => globalThis.String(e))
        : [],
    };
  },

  toJSON(message: ListPublishLinkImagesResponse): unknown {
    const obj: any = {};
    if (message.episodeName !== undefined) {
      obj.episodeName = message.episodeName;
    }
    if (message.processName !== undefined) {
      obj.processName = message.processName;
    }
    if (message.cutCount !== undefined) {
      obj.cutCount = Math.round(message.cutCount);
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
    message.episodeName = object.episodeName ?? "";
    message.processName = object.processName ?? "";
    message.cutCount = object.cutCount ?? 0;
    message.outputImages = object.outputImages?.map((e) => e) || [];
    return message;
  },
};

function createBaseLoginPublishLinkRequest(): LoginPublishLinkRequest {
  return { publishLinkId: 0, password: "" };
}

export const LoginPublishLinkRequest = {
  encode(message: LoginPublishLinkRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.publishLinkId !== 0) {
      writer.uint32(8).int64(message.publishLinkId);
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

          message.publishLinkId = longToNumber(reader.int64() as Long);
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
      publishLinkId: isSet(object.publishLinkId) ? globalThis.Number(object.publishLinkId) : 0,
      password: isSet(object.password) ? globalThis.String(object.password) : "",
    };
  },

  toJSON(message: LoginPublishLinkRequest): unknown {
    const obj: any = {};
    if (message.publishLinkId !== undefined) {
      obj.publishLinkId = Math.round(message.publishLinkId);
    }
    if (message.password !== undefined) {
      obj.password = message.password;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<LoginPublishLinkRequest>, I>>(base?: I): LoginPublishLinkRequest {
    return LoginPublishLinkRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<LoginPublishLinkRequest>, I>>(object: I): LoginPublishLinkRequest {
    const message = createBaseLoginPublishLinkRequest();
    message.publishLinkId = object.publishLinkId ?? 0;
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
    if (message.publishLinkToken !== undefined) {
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

export interface PublishLinkService {
  CreatePublishLink(request: CreatePublishLinkRequest): Promise<PublishLink>;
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
    this.ListPublishLinkImages = this.ListPublishLinkImages.bind(this);
    this.LoginPublishLink = this.LoginPublishLink.bind(this);
  }
  CreatePublishLink(request: CreatePublishLinkRequest): Promise<PublishLink> {
    const data = CreatePublishLinkRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreatePublishLink", data);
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
