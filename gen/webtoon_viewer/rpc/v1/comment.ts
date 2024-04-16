/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { CommentTarget, commentTargetFromJSON, commentTargetToJSON } from "./enum";
import { Comment } from "./types";

export interface CreateCommentRequest {
  target: CommentTarget;
  targetId: number;
  parentCommentId?: number | undefined;
  message: string;
}

export interface DeleteCommentRequest {
  commentId: number;
}

export interface UpdateCommentRequest {
  commentId: number;
  message: string;
}

export interface ListCommentsRequest {
  /** Comment Target으로 조회 */
  target: CommentTarget;
  /** target id */
  targetId: number;
  /** 상위 댓글아이디로 조회하는 경우, 없으면 전체 */
  parentCommentId?:
    | number
    | undefined;
  /** Category 조회를 시작 인덱스 (쿼리) */
  skip: number;
  /** Category 조회시 최대 조회 개수 (쿼리) */
  limit: number;
}

export interface ListCommentsResponse {
  /** 전체 Comment 개수 */
  totalCount: number;
  /** Comment 배열 정보 */
  comments: Comment[];
}

function createBaseCreateCommentRequest(): CreateCommentRequest {
  return { target: 0, targetId: 0, parentCommentId: undefined, message: "" };
}

export const CreateCommentRequest = {
  encode(message: CreateCommentRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.target !== 0) {
      writer.uint32(8).int32(message.target);
    }
    if (message.targetId !== 0) {
      writer.uint32(16).int64(message.targetId);
    }
    if (message.parentCommentId !== undefined) {
      writer.uint32(24).int64(message.parentCommentId);
    }
    if (message.message !== "") {
      writer.uint32(34).string(message.message);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateCommentRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateCommentRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.target = reader.int32() as any;
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.targetId = longToNumber(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.parentCommentId = longToNumber(reader.int64() as Long);
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.message = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreateCommentRequest {
    return {
      target: isSet(object.target) ? commentTargetFromJSON(object.target) : 0,
      targetId: isSet(object.targetId) ? globalThis.Number(object.targetId) : 0,
      parentCommentId: isSet(object.parentCommentId) ? globalThis.Number(object.parentCommentId) : undefined,
      message: isSet(object.message) ? globalThis.String(object.message) : "",
    };
  },

  toJSON(message: CreateCommentRequest): unknown {
    const obj: any = {};
    if (message.target !== undefined) {
      obj.target = commentTargetToJSON(message.target);
    }
    if (message.targetId !== undefined) {
      obj.targetId = Math.round(message.targetId);
    }
    if (message.parentCommentId !== undefined) {
      obj.parentCommentId = Math.round(message.parentCommentId);
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateCommentRequest>, I>>(base?: I): CreateCommentRequest {
    return CreateCommentRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateCommentRequest>, I>>(object: I): CreateCommentRequest {
    const message = createBaseCreateCommentRequest();
    message.target = object.target ?? 0;
    message.targetId = object.targetId ?? 0;
    message.parentCommentId = object.parentCommentId ?? undefined;
    message.message = object.message ?? "";
    return message;
  },
};

function createBaseDeleteCommentRequest(): DeleteCommentRequest {
  return { commentId: 0 };
}

export const DeleteCommentRequest = {
  encode(message: DeleteCommentRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.commentId !== 0) {
      writer.uint32(8).int64(message.commentId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeleteCommentRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeleteCommentRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.commentId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeleteCommentRequest {
    return { commentId: isSet(object.commentId) ? globalThis.Number(object.commentId) : 0 };
  },

  toJSON(message: DeleteCommentRequest): unknown {
    const obj: any = {};
    if (message.commentId !== undefined) {
      obj.commentId = Math.round(message.commentId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteCommentRequest>, I>>(base?: I): DeleteCommentRequest {
    return DeleteCommentRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteCommentRequest>, I>>(object: I): DeleteCommentRequest {
    const message = createBaseDeleteCommentRequest();
    message.commentId = object.commentId ?? 0;
    return message;
  },
};

function createBaseUpdateCommentRequest(): UpdateCommentRequest {
  return { commentId: 0, message: "" };
}

export const UpdateCommentRequest = {
  encode(message: UpdateCommentRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.commentId !== 0) {
      writer.uint32(8).int64(message.commentId);
    }
    if (message.message !== "") {
      writer.uint32(18).string(message.message);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateCommentRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateCommentRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.commentId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.message = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): UpdateCommentRequest {
    return {
      commentId: isSet(object.commentId) ? globalThis.Number(object.commentId) : 0,
      message: isSet(object.message) ? globalThis.String(object.message) : "",
    };
  },

  toJSON(message: UpdateCommentRequest): unknown {
    const obj: any = {};
    if (message.commentId !== undefined) {
      obj.commentId = Math.round(message.commentId);
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateCommentRequest>, I>>(base?: I): UpdateCommentRequest {
    return UpdateCommentRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateCommentRequest>, I>>(object: I): UpdateCommentRequest {
    const message = createBaseUpdateCommentRequest();
    message.commentId = object.commentId ?? 0;
    message.message = object.message ?? "";
    return message;
  },
};

function createBaseListCommentsRequest(): ListCommentsRequest {
  return { target: 0, targetId: 0, parentCommentId: undefined, skip: 0, limit: 0 };
}

export const ListCommentsRequest = {
  encode(message: ListCommentsRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.target !== 0) {
      writer.uint32(8).int32(message.target);
    }
    if (message.targetId !== 0) {
      writer.uint32(16).int64(message.targetId);
    }
    if (message.parentCommentId !== undefined) {
      writer.uint32(24).int64(message.parentCommentId);
    }
    if (message.skip !== 0) {
      writer.uint32(32).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(40).int32(message.limit);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListCommentsRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListCommentsRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.target = reader.int32() as any;
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.targetId = longToNumber(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.parentCommentId = longToNumber(reader.int64() as Long);
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.skip = reader.int32();
          continue;
        case 5:
          if (tag !== 40) {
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

  fromJSON(object: any): ListCommentsRequest {
    return {
      target: isSet(object.target) ? commentTargetFromJSON(object.target) : 0,
      targetId: isSet(object.targetId) ? globalThis.Number(object.targetId) : 0,
      parentCommentId: isSet(object.parentCommentId) ? globalThis.Number(object.parentCommentId) : undefined,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
    };
  },

  toJSON(message: ListCommentsRequest): unknown {
    const obj: any = {};
    if (message.target !== undefined) {
      obj.target = commentTargetToJSON(message.target);
    }
    if (message.targetId !== undefined) {
      obj.targetId = Math.round(message.targetId);
    }
    if (message.parentCommentId !== undefined) {
      obj.parentCommentId = Math.round(message.parentCommentId);
    }
    if (message.skip !== undefined) {
      obj.skip = Math.round(message.skip);
    }
    if (message.limit !== undefined) {
      obj.limit = Math.round(message.limit);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListCommentsRequest>, I>>(base?: I): ListCommentsRequest {
    return ListCommentsRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListCommentsRequest>, I>>(object: I): ListCommentsRequest {
    const message = createBaseListCommentsRequest();
    message.target = object.target ?? 0;
    message.targetId = object.targetId ?? 0;
    message.parentCommentId = object.parentCommentId ?? undefined;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    return message;
  },
};

function createBaseListCommentsResponse(): ListCommentsResponse {
  return { totalCount: 0, comments: [] };
}

export const ListCommentsResponse = {
  encode(message: ListCommentsResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.comments) {
      Comment.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListCommentsResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListCommentsResponse();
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

          message.comments.push(Comment.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListCommentsResponse {
    return {
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      comments: globalThis.Array.isArray(object?.comments) ? object.comments.map((e: any) => Comment.fromJSON(e)) : [],
    };
  },

  toJSON(message: ListCommentsResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.comments?.length) {
      obj.comments = message.comments.map((e) => Comment.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListCommentsResponse>, I>>(base?: I): ListCommentsResponse {
    return ListCommentsResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListCommentsResponse>, I>>(object: I): ListCommentsResponse {
    const message = createBaseListCommentsResponse();
    message.totalCount = object.totalCount ?? 0;
    message.comments = object.comments?.map((e) => Comment.fromPartial(e)) || [];
    return message;
  },
};

export interface CommentService {
  /** Comment 생성 */
  CreateComment(request: CreateCommentRequest): Promise<Comment>;
  /** Comment 삭제 */
  DeleteComment(request: DeleteCommentRequest): Promise<Empty>;
  /** Comment 수정 */
  UpdateComment(request: UpdateCommentRequest): Promise<Comment>;
  /** Comment 리스트 조회 */
  ListComments(request: ListCommentsRequest): Promise<ListCommentsResponse>;
}

export const CommentServiceServiceName = "webtoon_viewer.rpc.v1.CommentService";
export class CommentServiceClientImpl implements CommentService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || CommentServiceServiceName;
    this.rpc = rpc;
    this.CreateComment = this.CreateComment.bind(this);
    this.DeleteComment = this.DeleteComment.bind(this);
    this.UpdateComment = this.UpdateComment.bind(this);
    this.ListComments = this.ListComments.bind(this);
  }
  CreateComment(request: CreateCommentRequest): Promise<Comment> {
    const data = CreateCommentRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateComment", data);
    return promise.then((data) => Comment.decode(_m0.Reader.create(data)));
  }

  DeleteComment(request: DeleteCommentRequest): Promise<Empty> {
    const data = DeleteCommentRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeleteComment", data);
    return promise.then((data) => Empty.decode(_m0.Reader.create(data)));
  }

  UpdateComment(request: UpdateCommentRequest): Promise<Comment> {
    const data = UpdateCommentRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateComment", data);
    return promise.then((data) => Comment.decode(_m0.Reader.create(data)));
  }

  ListComments(request: ListCommentsRequest): Promise<ListCommentsResponse> {
    const data = ListCommentsRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListComments", data);
    return promise.then((data) => ListCommentsResponse.decode(_m0.Reader.create(data)));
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
