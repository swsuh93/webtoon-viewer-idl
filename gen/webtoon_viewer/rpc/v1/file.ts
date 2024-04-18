/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";

export interface File {
  fieldName: string;
  originalName: string;
  encoding: string;
  mimeType: string;
  buffer: Uint8Array;
  size: number;
  height?: number | undefined;
  width?: number | undefined;
}

export interface UploadImageRequest {
  projectId: number;
  image: File | undefined;
}

export interface UploadImageResponse {
  imageUrl: string;
}

function createBaseFile(): File {
  return {
    fieldName: "",
    originalName: "",
    encoding: "",
    mimeType: "",
    buffer: new Uint8Array(0),
    size: 0,
    height: undefined,
    width: undefined,
  };
}

export const File = {
  encode(message: File, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.fieldName !== "") {
      writer.uint32(10).string(message.fieldName);
    }
    if (message.originalName !== "") {
      writer.uint32(18).string(message.originalName);
    }
    if (message.encoding !== "") {
      writer.uint32(26).string(message.encoding);
    }
    if (message.mimeType !== "") {
      writer.uint32(34).string(message.mimeType);
    }
    if (message.buffer.length !== 0) {
      writer.uint32(42).bytes(message.buffer);
    }
    if (message.size !== 0) {
      writer.uint32(48).int32(message.size);
    }
    if (message.height !== undefined) {
      writer.uint32(56).int32(message.height);
    }
    if (message.width !== undefined) {
      writer.uint32(64).int32(message.width);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): File {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseFile();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.fieldName = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.originalName = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.encoding = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.mimeType = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.buffer = reader.bytes();
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }

          message.size = reader.int32();
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }

          message.height = reader.int32();
          continue;
        case 8:
          if (tag !== 64) {
            break;
          }

          message.width = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): File {
    return {
      fieldName: isSet(object.fieldName) ? globalThis.String(object.fieldName) : "",
      originalName: isSet(object.originalName) ? globalThis.String(object.originalName) : "",
      encoding: isSet(object.encoding) ? globalThis.String(object.encoding) : "",
      mimeType: isSet(object.mimeType) ? globalThis.String(object.mimeType) : "",
      buffer: isSet(object.buffer) ? bytesFromBase64(object.buffer) : new Uint8Array(0),
      size: isSet(object.size) ? globalThis.Number(object.size) : 0,
      height: isSet(object.height) ? globalThis.Number(object.height) : undefined,
      width: isSet(object.width) ? globalThis.Number(object.width) : undefined,
    };
  },

  toJSON(message: File): unknown {
    const obj: any = {};
    if (message.fieldName !== undefined) {
      obj.fieldName = message.fieldName;
    }
    if (message.originalName !== undefined) {
      obj.originalName = message.originalName;
    }
    if (message.encoding !== undefined) {
      obj.encoding = message.encoding;
    }
    if (message.mimeType !== undefined) {
      obj.mimeType = message.mimeType;
    }
    if (message.buffer !== undefined) {
      obj.buffer = base64FromBytes(message.buffer);
    }
    if (message.size !== undefined) {
      obj.size = Math.round(message.size);
    }
    if (message.height !== undefined) {
      obj.height = Math.round(message.height);
    }
    if (message.width !== undefined) {
      obj.width = Math.round(message.width);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<File>, I>>(base?: I): File {
    return File.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<File>, I>>(object: I): File {
    const message = createBaseFile();
    message.fieldName = object.fieldName ?? "";
    message.originalName = object.originalName ?? "";
    message.encoding = object.encoding ?? "";
    message.mimeType = object.mimeType ?? "";
    message.buffer = object.buffer ?? new Uint8Array(0);
    message.size = object.size ?? 0;
    message.height = object.height ?? undefined;
    message.width = object.width ?? undefined;
    return message;
  },
};

function createBaseUploadImageRequest(): UploadImageRequest {
  return { projectId: 0, image: undefined };
}

export const UploadImageRequest = {
  encode(message: UploadImageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== 0) {
      writer.uint32(8).int64(message.projectId);
    }
    if (message.image !== undefined) {
      File.encode(message.image, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UploadImageRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUploadImageRequest();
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

          message.image = File.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): UploadImageRequest {
    return {
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : 0,
      image: isSet(object.image) ? File.fromJSON(object.image) : undefined,
    };
  },

  toJSON(message: UploadImageRequest): unknown {
    const obj: any = {};
    if (message.projectId !== undefined) {
      obj.projectId = Math.round(message.projectId);
    }
    if (message.image !== undefined) {
      obj.image = File.toJSON(message.image);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UploadImageRequest>, I>>(base?: I): UploadImageRequest {
    return UploadImageRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UploadImageRequest>, I>>(object: I): UploadImageRequest {
    const message = createBaseUploadImageRequest();
    message.projectId = object.projectId ?? 0;
    message.image = (object.image !== undefined && object.image !== null) ? File.fromPartial(object.image) : undefined;
    return message;
  },
};

function createBaseUploadImageResponse(): UploadImageResponse {
  return { imageUrl: "" };
}

export const UploadImageResponse = {
  encode(message: UploadImageResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.imageUrl !== "") {
      writer.uint32(10).string(message.imageUrl);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UploadImageResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUploadImageResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.imageUrl = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): UploadImageResponse {
    return { imageUrl: isSet(object.imageUrl) ? globalThis.String(object.imageUrl) : "" };
  },

  toJSON(message: UploadImageResponse): unknown {
    const obj: any = {};
    if (message.imageUrl !== undefined) {
      obj.imageUrl = message.imageUrl;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UploadImageResponse>, I>>(base?: I): UploadImageResponse {
    return UploadImageResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UploadImageResponse>, I>>(object: I): UploadImageResponse {
    const message = createBaseUploadImageResponse();
    message.imageUrl = object.imageUrl ?? "";
    return message;
  },
};

export interface FileService {
  /** 이미지 업로드(url 이용을 위하여) */
  UploadImage(request: UploadImageRequest): Promise<UploadImageResponse>;
}

export const FileServiceServiceName = "webtoon_viewer.rpc.v1.FileService";
export class FileServiceClientImpl implements FileService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || FileServiceServiceName;
    this.rpc = rpc;
    this.UploadImage = this.UploadImage.bind(this);
  }
  UploadImage(request: UploadImageRequest): Promise<UploadImageResponse> {
    const data = UploadImageRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UploadImage", data);
    return promise.then((data) => UploadImageResponse.decode(_m0.Reader.create(data)));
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
