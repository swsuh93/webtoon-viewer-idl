/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { PostSearchTarget, postSearchTargetFromJSON, postSearchTargetToJSON } from "./enum";
import { File } from "./file";
import { Post, PostDetail } from "./types";

export interface CreatePostRequest {
  projectId: number;
  title: string;
  contents: string;
  categoryId: number;
  files: File[];
}

export interface DeletePostRequest {
  /** 삭제할 Post ID (파라미터) */
  postId: number;
}

export interface GetPostRequest {
  /** 조회할 Post ID (파라미터) */
  postId: number;
}

export interface UpdatePostRequest {
  /** 수정할 Post ID (파라미터) */
  postId: number;
  title: string;
  contents: string;
  categoryId: number;
  /** 삭제 파일 IDs (없으면 빈 배열) */
  deleteFileIds: number[];
  /** 추가 파일 정보 (없으면 빈 배열) */
  addFiles: File[];
}

export interface ListPostsRequest {
  /** Post가 포함된 Project ID */
  projectId: number;
  /** Post 조회를 시작 인덱스 (쿼리) */
  skip: number;
  /** Post 조회시 최대 조회 개수 (쿼리) */
  limit: number;
  /** Category ID, 없으면 전체 */
  categoryId?:
    | number
    | undefined;
  /** keyword 검색 target, 없으면 전체 */
  postSearchTarget?:
    | PostSearchTarget
    | undefined;
  /** Post 검색 keyword, 없으면 전체 */
  keyword?: string | undefined;
}

export interface ListPostsResponse {
  /** 전체 Post 개수 */
  totalCount: number;
  /** Post 배열 정보 */
  posts: Post[];
}

function createBaseCreatePostRequest(): CreatePostRequest {
  return { projectId: 0, title: "", contents: "", categoryId: 0, files: [] };
}

export const CreatePostRequest = {
  encode(message: CreatePostRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== 0) {
      writer.uint32(8).int64(message.projectId);
    }
    if (message.title !== "") {
      writer.uint32(18).string(message.title);
    }
    if (message.contents !== "") {
      writer.uint32(26).string(message.contents);
    }
    if (message.categoryId !== 0) {
      writer.uint32(32).int64(message.categoryId);
    }
    for (const v of message.files) {
      File.encode(v!, writer.uint32(42).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreatePostRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreatePostRequest();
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

          message.title = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.contents = reader.string();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.categoryId = longToNumber(reader.int64() as Long);
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.files.push(File.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreatePostRequest {
    return {
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : 0,
      title: isSet(object.title) ? globalThis.String(object.title) : "",
      contents: isSet(object.contents) ? globalThis.String(object.contents) : "",
      categoryId: isSet(object.categoryId) ? globalThis.Number(object.categoryId) : 0,
      files: globalThis.Array.isArray(object?.files) ? object.files.map((e: any) => File.fromJSON(e)) : [],
    };
  },

  toJSON(message: CreatePostRequest): unknown {
    const obj: any = {};
    if (message.projectId !== undefined) {
      obj.projectId = Math.round(message.projectId);
    }
    if (message.title !== undefined) {
      obj.title = message.title;
    }
    if (message.contents !== undefined) {
      obj.contents = message.contents;
    }
    if (message.categoryId !== undefined) {
      obj.categoryId = Math.round(message.categoryId);
    }
    if (message.files?.length) {
      obj.files = message.files.map((e) => File.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreatePostRequest>, I>>(base?: I): CreatePostRequest {
    return CreatePostRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreatePostRequest>, I>>(object: I): CreatePostRequest {
    const message = createBaseCreatePostRequest();
    message.projectId = object.projectId ?? 0;
    message.title = object.title ?? "";
    message.contents = object.contents ?? "";
    message.categoryId = object.categoryId ?? 0;
    message.files = object.files?.map((e) => File.fromPartial(e)) || [];
    return message;
  },
};

function createBaseDeletePostRequest(): DeletePostRequest {
  return { postId: 0 };
}

export const DeletePostRequest = {
  encode(message: DeletePostRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.postId !== 0) {
      writer.uint32(8).int64(message.postId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeletePostRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeletePostRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.postId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeletePostRequest {
    return { postId: isSet(object.postId) ? globalThis.Number(object.postId) : 0 };
  },

  toJSON(message: DeletePostRequest): unknown {
    const obj: any = {};
    if (message.postId !== undefined) {
      obj.postId = Math.round(message.postId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeletePostRequest>, I>>(base?: I): DeletePostRequest {
    return DeletePostRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeletePostRequest>, I>>(object: I): DeletePostRequest {
    const message = createBaseDeletePostRequest();
    message.postId = object.postId ?? 0;
    return message;
  },
};

function createBaseGetPostRequest(): GetPostRequest {
  return { postId: 0 };
}

export const GetPostRequest = {
  encode(message: GetPostRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.postId !== 0) {
      writer.uint32(8).int64(message.postId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetPostRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetPostRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.postId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetPostRequest {
    return { postId: isSet(object.postId) ? globalThis.Number(object.postId) : 0 };
  },

  toJSON(message: GetPostRequest): unknown {
    const obj: any = {};
    if (message.postId !== undefined) {
      obj.postId = Math.round(message.postId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetPostRequest>, I>>(base?: I): GetPostRequest {
    return GetPostRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetPostRequest>, I>>(object: I): GetPostRequest {
    const message = createBaseGetPostRequest();
    message.postId = object.postId ?? 0;
    return message;
  },
};

function createBaseUpdatePostRequest(): UpdatePostRequest {
  return { postId: 0, title: "", contents: "", categoryId: 0, deleteFileIds: [], addFiles: [] };
}

export const UpdatePostRequest = {
  encode(message: UpdatePostRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.postId !== 0) {
      writer.uint32(8).int64(message.postId);
    }
    if (message.title !== "") {
      writer.uint32(18).string(message.title);
    }
    if (message.contents !== "") {
      writer.uint32(26).string(message.contents);
    }
    if (message.categoryId !== 0) {
      writer.uint32(32).int64(message.categoryId);
    }
    writer.uint32(42).fork();
    for (const v of message.deleteFileIds) {
      writer.int64(v);
    }
    writer.ldelim();
    for (const v of message.addFiles) {
      File.encode(v!, writer.uint32(50).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdatePostRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdatePostRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.postId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.title = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.contents = reader.string();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }

          message.categoryId = longToNumber(reader.int64() as Long);
          continue;
        case 5:
          if (tag === 40) {
            message.deleteFileIds.push(longToNumber(reader.int64() as Long));

            continue;
          }

          if (tag === 42) {
            const end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) {
              message.deleteFileIds.push(longToNumber(reader.int64() as Long));
            }

            continue;
          }

          break;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.addFiles.push(File.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): UpdatePostRequest {
    return {
      postId: isSet(object.postId) ? globalThis.Number(object.postId) : 0,
      title: isSet(object.title) ? globalThis.String(object.title) : "",
      contents: isSet(object.contents) ? globalThis.String(object.contents) : "",
      categoryId: isSet(object.categoryId) ? globalThis.Number(object.categoryId) : 0,
      deleteFileIds: globalThis.Array.isArray(object?.deleteFileIds)
        ? object.deleteFileIds.map((e: any) => globalThis.Number(e))
        : [],
      addFiles: globalThis.Array.isArray(object?.addFiles) ? object.addFiles.map((e: any) => File.fromJSON(e)) : [],
    };
  },

  toJSON(message: UpdatePostRequest): unknown {
    const obj: any = {};
    if (message.postId !== undefined) {
      obj.postId = Math.round(message.postId);
    }
    if (message.title !== undefined) {
      obj.title = message.title;
    }
    if (message.contents !== undefined) {
      obj.contents = message.contents;
    }
    if (message.categoryId !== undefined) {
      obj.categoryId = Math.round(message.categoryId);
    }
    if (message.deleteFileIds?.length) {
      obj.deleteFileIds = message.deleteFileIds.map((e) => Math.round(e));
    }
    if (message.addFiles?.length) {
      obj.addFiles = message.addFiles.map((e) => File.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdatePostRequest>, I>>(base?: I): UpdatePostRequest {
    return UpdatePostRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdatePostRequest>, I>>(object: I): UpdatePostRequest {
    const message = createBaseUpdatePostRequest();
    message.postId = object.postId ?? 0;
    message.title = object.title ?? "";
    message.contents = object.contents ?? "";
    message.categoryId = object.categoryId ?? 0;
    message.deleteFileIds = object.deleteFileIds?.map((e) => e) || [];
    message.addFiles = object.addFiles?.map((e) => File.fromPartial(e)) || [];
    return message;
  },
};

function createBaseListPostsRequest(): ListPostsRequest {
  return { projectId: 0, skip: 0, limit: 0, categoryId: undefined, postSearchTarget: undefined, keyword: undefined };
}

export const ListPostsRequest = {
  encode(message: ListPostsRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== 0) {
      writer.uint32(8).int64(message.projectId);
    }
    if (message.skip !== 0) {
      writer.uint32(16).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(24).int32(message.limit);
    }
    if (message.categoryId !== undefined) {
      writer.uint32(32).int64(message.categoryId);
    }
    if (message.postSearchTarget !== undefined) {
      writer.uint32(40).int32(message.postSearchTarget);
    }
    if (message.keyword !== undefined) {
      writer.uint32(50).string(message.keyword);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPostsRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPostsRequest();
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
          if (tag !== 32) {
            break;
          }

          message.categoryId = longToNumber(reader.int64() as Long);
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }

          message.postSearchTarget = reader.int32() as any;
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.keyword = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListPostsRequest {
    return {
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : 0,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
      categoryId: isSet(object.categoryId) ? globalThis.Number(object.categoryId) : undefined,
      postSearchTarget: isSet(object.postSearchTarget) ? postSearchTargetFromJSON(object.postSearchTarget) : undefined,
      keyword: isSet(object.keyword) ? globalThis.String(object.keyword) : undefined,
    };
  },

  toJSON(message: ListPostsRequest): unknown {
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
    if (message.categoryId !== undefined) {
      obj.categoryId = Math.round(message.categoryId);
    }
    if (message.postSearchTarget !== undefined) {
      obj.postSearchTarget = postSearchTargetToJSON(message.postSearchTarget);
    }
    if (message.keyword !== undefined) {
      obj.keyword = message.keyword;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPostsRequest>, I>>(base?: I): ListPostsRequest {
    return ListPostsRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPostsRequest>, I>>(object: I): ListPostsRequest {
    const message = createBaseListPostsRequest();
    message.projectId = object.projectId ?? 0;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    message.categoryId = object.categoryId ?? undefined;
    message.postSearchTarget = object.postSearchTarget ?? undefined;
    message.keyword = object.keyword ?? undefined;
    return message;
  },
};

function createBaseListPostsResponse(): ListPostsResponse {
  return { totalCount: 0, posts: [] };
}

export const ListPostsResponse = {
  encode(message: ListPostsResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.posts) {
      Post.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPostsResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPostsResponse();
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

          message.posts.push(Post.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListPostsResponse {
    return {
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      posts: globalThis.Array.isArray(object?.posts) ? object.posts.map((e: any) => Post.fromJSON(e)) : [],
    };
  },

  toJSON(message: ListPostsResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.posts?.length) {
      obj.posts = message.posts.map((e) => Post.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPostsResponse>, I>>(base?: I): ListPostsResponse {
    return ListPostsResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPostsResponse>, I>>(object: I): ListPostsResponse {
    const message = createBaseListPostsResponse();
    message.totalCount = object.totalCount ?? 0;
    message.posts = object.posts?.map((e) => Post.fromPartial(e)) || [];
    return message;
  },
};

export interface PostService {
  /** 게시글 생성 */
  CreatePost(request: CreatePostRequest): Promise<PostDetail>;
  /** 게시글 삭제 */
  DeletePost(request: DeletePostRequest): Promise<Empty>;
  /** 게시글 조회 */
  GetPost(request: GetPostRequest): Promise<PostDetail>;
  /** 게시글 업데이트 */
  UpdatePost(request: UpdatePostRequest): Promise<PostDetail>;
  /** 게시글 리스트 조회 */
  ListPosts(request: ListPostsRequest): Promise<ListPostsResponse>;
}

export const PostServiceServiceName = "webtoon_viewer.rpc.v1.PostService";
export class PostServiceClientImpl implements PostService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || PostServiceServiceName;
    this.rpc = rpc;
    this.CreatePost = this.CreatePost.bind(this);
    this.DeletePost = this.DeletePost.bind(this);
    this.GetPost = this.GetPost.bind(this);
    this.UpdatePost = this.UpdatePost.bind(this);
    this.ListPosts = this.ListPosts.bind(this);
  }
  CreatePost(request: CreatePostRequest): Promise<PostDetail> {
    const data = CreatePostRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreatePost", data);
    return promise.then((data) => PostDetail.decode(_m0.Reader.create(data)));
  }

  DeletePost(request: DeletePostRequest): Promise<Empty> {
    const data = DeletePostRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeletePost", data);
    return promise.then((data) => Empty.decode(_m0.Reader.create(data)));
  }

  GetPost(request: GetPostRequest): Promise<PostDetail> {
    const data = GetPostRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetPost", data);
    return promise.then((data) => PostDetail.decode(_m0.Reader.create(data)));
  }

  UpdatePost(request: UpdatePostRequest): Promise<PostDetail> {
    const data = UpdatePostRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdatePost", data);
    return promise.then((data) => PostDetail.decode(_m0.Reader.create(data)));
  }

  ListPosts(request: ListPostsRequest): Promise<ListPostsResponse> {
    const data = ListPostsRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListPosts", data);
    return promise.then((data) => ListPostsResponse.decode(_m0.Reader.create(data)));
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
