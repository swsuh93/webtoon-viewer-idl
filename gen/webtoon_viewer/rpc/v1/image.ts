/* eslint-disable */
import _m0 from "protobufjs/minimal";

export interface Image {
  fieldname: string;
  originalnam: string;
  encoding: string;
  mimetype: string;
  buffer: Uint8Array;
  size: number;
}

function createBaseImage(): Image {
  return { fieldname: "", originalnam: "", encoding: "", mimetype: "", buffer: new Uint8Array(0), size: 0 };
}

export const Image = {
  encode(message: Image, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.fieldname !== "") {
      writer.uint32(10).string(message.fieldname);
    }
    if (message.originalnam !== "") {
      writer.uint32(18).string(message.originalnam);
    }
    if (message.encoding !== "") {
      writer.uint32(26).string(message.encoding);
    }
    if (message.mimetype !== "") {
      writer.uint32(34).string(message.mimetype);
    }
    if (message.buffer.length !== 0) {
      writer.uint32(42).bytes(message.buffer);
    }
    if (message.size !== 0) {
      writer.uint32(48).int32(message.size);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): Image {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseImage();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }

          message.fieldname = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.originalnam = reader.string();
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

          message.mimetype = reader.string();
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
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): Image {
    return {
      fieldname: isSet(object.fieldname) ? globalThis.String(object.fieldname) : "",
      originalnam: isSet(object.originalnam) ? globalThis.String(object.originalnam) : "",
      encoding: isSet(object.encoding) ? globalThis.String(object.encoding) : "",
      mimetype: isSet(object.mimetype) ? globalThis.String(object.mimetype) : "",
      buffer: isSet(object.buffer) ? bytesFromBase64(object.buffer) : new Uint8Array(0),
      size: isSet(object.size) ? globalThis.Number(object.size) : 0,
    };
  },

  toJSON(message: Image): unknown {
    const obj: any = {};
    if (message.fieldname !== "") {
      obj.fieldname = message.fieldname;
    }
    if (message.originalnam !== "") {
      obj.originalnam = message.originalnam;
    }
    if (message.encoding !== "") {
      obj.encoding = message.encoding;
    }
    if (message.mimetype !== "") {
      obj.mimetype = message.mimetype;
    }
    if (message.buffer.length !== 0) {
      obj.buffer = base64FromBytes(message.buffer);
    }
    if (message.size !== 0) {
      obj.size = Math.round(message.size);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<Image>, I>>(base?: I): Image {
    return Image.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<Image>, I>>(object: I): Image {
    const message = createBaseImage();
    message.fieldname = object.fieldname ?? "";
    message.originalnam = object.originalnam ?? "";
    message.encoding = object.encoding ?? "";
    message.mimetype = object.mimetype ?? "";
    message.buffer = object.buffer ?? new Uint8Array(0);
    message.size = object.size ?? 0;
    return message;
  },
};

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

type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;

type DeepPartial<T> = T extends Builtin ? T
  : T extends globalThis.Array<infer U> ? globalThis.Array<DeepPartial<U>>
  : T extends ReadonlyArray<infer U> ? ReadonlyArray<DeepPartial<U>>
  : T extends {} ? { [K in keyof T]?: DeepPartial<T[K]> }
  : Partial<T>;

type KeysOfUnion<T> = T extends T ? keyof T : never;
type Exact<P, I extends P> = P extends Builtin ? P
  : P & { [K in keyof P]: Exact<P[K], I[K]> } & { [K in Exclude<keyof I, KeysOfUnion<P>>]: never };

function isSet(value: any): boolean {
  return value !== null && value !== undefined;
}
