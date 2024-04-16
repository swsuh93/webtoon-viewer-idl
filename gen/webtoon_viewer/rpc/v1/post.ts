/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { PostSearchTarget, postSearchTargetFromJSON, postSearchTargetToJSON } from "./enum";
import { File } from "./file";
import { ParentPostComment, Post, PostCategory, PostComment, PostDetail } from "./types";

export interface UploadImageRequest {
  image: File | undefined;
}

export interface UploadImageResponse {
  imageUrl: string;
}

export interface CreatePostRequest {
  title: string;
  contents: string;
  postCategoryId?: number | undefined;
  postCategoryName?: string | undefined;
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
  title?: string | undefined;
  contents?: string | undefined;
  postCategoryId?: number | undefined;
  postCategoryName?:
    | string
    | undefined;
  /** 삭제 파일 IDs (없으면 빈 배열) */
  deleteFileIds: string[];
  /** 추가 파일 정보 (없으면 빈 배열) */
  addFiles: File[];
}

export interface ListPostRequest {
  /** Post가 포함된 Project ID */
  projectId: number;
  /** Post 조회를 시작 인덱스 (쿼리) */
  skip: number;
  /** Post 조회시 최대 조회 개수 (쿼리) */
  limit: number;
  /** Post Category ID, 없으면 전체 */
  postCategoryId?:
    | number
    | undefined;
  /** keyword 검색 target, 없으면 전체 */
  postSearchTarget?:
    | PostSearchTarget
    | undefined;
  /** Post 검색 keyword, 없으면 전체 */
  keyword?: string | undefined;
}

export interface ListPostResponse {
  /** 전체 Post 개수 */
  totalCount: number;
  /** Post 배열 정보 */
  posts: Post[];
}

export interface CreatePostCommentRequest {
  postId: number;
  postCommentId?:
    | number
    | undefined;
  /** 백엔드에서 관리? */
  level: number;
  message: string;
}

export interface DeletePostCommentRequest {
  postCommentId: number;
}

export interface UpdatePostCommentRequest {
  postCommentId: number;
  message: string;
}

export interface ListPostCommentsRequest {
  /** PostComment가 포함된 Post Id */
  postId: number;
  /** PostComment 조회를 시작 인덱스 (쿼리) */
  skip: number;
  /** PostComment 조회시 최대 조회 개수 (쿼리) */
  limit: number;
}

export interface ListPostCommentsResponse {
  /** 전체 PostComment 개수 (parent 기준) */
  totalCount: number;
  /** ParentPostComment 배열 정보 */
  parentPostComments: ParentPostComment[];
}

export interface ListPostCategoriesRequest {
  /** Project에 포함되는 PostCategory만을 조회하고 싶은 경우, 없으면 전체 */
  projectId?:
    | number
    | undefined;
  /** PostCategory만을 조회를 시작 인덱스 (쿼리) */
  skip: number;
  /** PostCategory만을 조회시 최대 조회 개수 (쿼리) */
  limit: number;
}

export interface ListPostCategoriesResponse {
  /** 전체 PostCategory만을 개수 */
  totalCount: number;
  /** PostCategory만을 배열 정보 */
  postCategories: PostCategory[];
}

function createBaseUploadImageRequest(): UploadImageRequest {
  return { image: undefined };
}

export const UploadImageRequest = {
  encode(message: UploadImageRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.image !== undefined) {
      File.encode(message.image, writer.uint32(10).fork()).ldelim();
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
          if (tag !== 10) {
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
    return { image: isSet(object.image) ? File.fromJSON(object.image) : undefined };
  },

  toJSON(message: UploadImageRequest): unknown {
    const obj: any = {};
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

function createBaseCreatePostRequest(): CreatePostRequest {
  return { title: "", contents: "", postCategoryId: undefined, postCategoryName: undefined, files: [] };
}

export const CreatePostRequest = {
  encode(message: CreatePostRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.title !== "") {
      writer.uint32(10).string(message.title);
    }
    if (message.contents !== "") {
      writer.uint32(18).string(message.contents);
    }
    if (message.postCategoryId !== undefined) {
      writer.uint32(24).int64(message.postCategoryId);
    }
    if (message.postCategoryName !== undefined) {
      writer.uint32(34).string(message.postCategoryName);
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
          if (tag !== 10) {
            break;
          }

          message.title = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.contents = reader.string();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.postCategoryId = longToNumber(reader.int64() as Long);
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }

          message.postCategoryName = reader.string();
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
      title: isSet(object.title) ? globalThis.String(object.title) : "",
      contents: isSet(object.contents) ? globalThis.String(object.contents) : "",
      postCategoryId: isSet(object.postCategoryId) ? globalThis.Number(object.postCategoryId) : undefined,
      postCategoryName: isSet(object.postCategoryName) ? globalThis.String(object.postCategoryName) : undefined,
      files: globalThis.Array.isArray(object?.files) ? object.files.map((e: any) => File.fromJSON(e)) : [],
    };
  },

  toJSON(message: CreatePostRequest): unknown {
    const obj: any = {};
    if (message.title !== undefined) {
      obj.title = message.title;
    }
    if (message.contents !== undefined) {
      obj.contents = message.contents;
    }
    if (message.postCategoryId !== undefined) {
      obj.postCategoryId = Math.round(message.postCategoryId);
    }
    if (message.postCategoryName !== undefined) {
      obj.postCategoryName = message.postCategoryName;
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
    message.title = object.title ?? "";
    message.contents = object.contents ?? "";
    message.postCategoryId = object.postCategoryId ?? undefined;
    message.postCategoryName = object.postCategoryName ?? undefined;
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
  return {
    postId: 0,
    title: undefined,
    contents: undefined,
    postCategoryId: undefined,
    postCategoryName: undefined,
    deleteFileIds: [],
    addFiles: [],
  };
}

export const UpdatePostRequest = {
  encode(message: UpdatePostRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.postId !== 0) {
      writer.uint32(8).int64(message.postId);
    }
    if (message.title !== undefined) {
      writer.uint32(18).string(message.title);
    }
    if (message.contents !== undefined) {
      writer.uint32(26).string(message.contents);
    }
    if (message.postCategoryId !== undefined) {
      writer.uint32(32).int64(message.postCategoryId);
    }
    if (message.postCategoryName !== undefined) {
      writer.uint32(42).string(message.postCategoryName);
    }
    for (const v of message.deleteFileIds) {
      writer.uint32(50).string(v!);
    }
    for (const v of message.addFiles) {
      File.encode(v!, writer.uint32(58).fork()).ldelim();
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

          message.postCategoryId = longToNumber(reader.int64() as Long);
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }

          message.postCategoryName = reader.string();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }

          message.deleteFileIds.push(reader.string());
          continue;
        case 7:
          if (tag !== 58) {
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
      title: isSet(object.title) ? globalThis.String(object.title) : undefined,
      contents: isSet(object.contents) ? globalThis.String(object.contents) : undefined,
      postCategoryId: isSet(object.postCategoryId) ? globalThis.Number(object.postCategoryId) : undefined,
      postCategoryName: isSet(object.postCategoryName) ? globalThis.String(object.postCategoryName) : undefined,
      deleteFileIds: globalThis.Array.isArray(object?.deleteFileIds)
        ? object.deleteFileIds.map((e: any) => globalThis.String(e))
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
    if (message.postCategoryId !== undefined) {
      obj.postCategoryId = Math.round(message.postCategoryId);
    }
    if (message.postCategoryName !== undefined) {
      obj.postCategoryName = message.postCategoryName;
    }
    if (message.deleteFileIds?.length) {
      obj.deleteFileIds = message.deleteFileIds;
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
    message.title = object.title ?? undefined;
    message.contents = object.contents ?? undefined;
    message.postCategoryId = object.postCategoryId ?? undefined;
    message.postCategoryName = object.postCategoryName ?? undefined;
    message.deleteFileIds = object.deleteFileIds?.map((e) => e) || [];
    message.addFiles = object.addFiles?.map((e) => File.fromPartial(e)) || [];
    return message;
  },
};

function createBaseListPostRequest(): ListPostRequest {
  return {
    projectId: 0,
    skip: 0,
    limit: 0,
    postCategoryId: undefined,
    postSearchTarget: undefined,
    keyword: undefined,
  };
}

export const ListPostRequest = {
  encode(message: ListPostRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== 0) {
      writer.uint32(8).int64(message.projectId);
    }
    if (message.skip !== 0) {
      writer.uint32(16).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(24).int32(message.limit);
    }
    if (message.postCategoryId !== undefined) {
      writer.uint32(32).int64(message.postCategoryId);
    }
    if (message.postSearchTarget !== undefined) {
      writer.uint32(40).int32(message.postSearchTarget);
    }
    if (message.keyword !== undefined) {
      writer.uint32(50).string(message.keyword);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPostRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPostRequest();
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

          message.postCategoryId = longToNumber(reader.int64() as Long);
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

  fromJSON(object: any): ListPostRequest {
    return {
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : 0,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
      postCategoryId: isSet(object.postCategoryId) ? globalThis.Number(object.postCategoryId) : undefined,
      postSearchTarget: isSet(object.postSearchTarget) ? postSearchTargetFromJSON(object.postSearchTarget) : undefined,
      keyword: isSet(object.keyword) ? globalThis.String(object.keyword) : undefined,
    };
  },

  toJSON(message: ListPostRequest): unknown {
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
    if (message.postCategoryId !== undefined) {
      obj.postCategoryId = Math.round(message.postCategoryId);
    }
    if (message.postSearchTarget !== undefined) {
      obj.postSearchTarget = postSearchTargetToJSON(message.postSearchTarget);
    }
    if (message.keyword !== undefined) {
      obj.keyword = message.keyword;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPostRequest>, I>>(base?: I): ListPostRequest {
    return ListPostRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPostRequest>, I>>(object: I): ListPostRequest {
    const message = createBaseListPostRequest();
    message.projectId = object.projectId ?? 0;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    message.postCategoryId = object.postCategoryId ?? undefined;
    message.postSearchTarget = object.postSearchTarget ?? undefined;
    message.keyword = object.keyword ?? undefined;
    return message;
  },
};

function createBaseListPostResponse(): ListPostResponse {
  return { totalCount: 0, posts: [] };
}

export const ListPostResponse = {
  encode(message: ListPostResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.posts) {
      Post.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPostResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPostResponse();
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

  fromJSON(object: any): ListPostResponse {
    return {
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      posts: globalThis.Array.isArray(object?.posts) ? object.posts.map((e: any) => Post.fromJSON(e)) : [],
    };
  },

  toJSON(message: ListPostResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.posts?.length) {
      obj.posts = message.posts.map((e) => Post.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPostResponse>, I>>(base?: I): ListPostResponse {
    return ListPostResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPostResponse>, I>>(object: I): ListPostResponse {
    const message = createBaseListPostResponse();
    message.totalCount = object.totalCount ?? 0;
    message.posts = object.posts?.map((e) => Post.fromPartial(e)) || [];
    return message;
  },
};

function createBaseCreatePostCommentRequest(): CreatePostCommentRequest {
  return { postId: 0, postCommentId: undefined, level: 0, message: "" };
}

export const CreatePostCommentRequest = {
  encode(message: CreatePostCommentRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.postId !== 0) {
      writer.uint32(8).int64(message.postId);
    }
    if (message.postCommentId !== undefined) {
      writer.uint32(16).int64(message.postCommentId);
    }
    if (message.level !== 0) {
      writer.uint32(24).int32(message.level);
    }
    if (message.message !== "") {
      writer.uint32(34).string(message.message);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreatePostCommentRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreatePostCommentRequest();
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
          if (tag !== 16) {
            break;
          }

          message.postCommentId = longToNumber(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.level = reader.int32();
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

  fromJSON(object: any): CreatePostCommentRequest {
    return {
      postId: isSet(object.postId) ? globalThis.Number(object.postId) : 0,
      postCommentId: isSet(object.postCommentId) ? globalThis.Number(object.postCommentId) : undefined,
      level: isSet(object.level) ? globalThis.Number(object.level) : 0,
      message: isSet(object.message) ? globalThis.String(object.message) : "",
    };
  },

  toJSON(message: CreatePostCommentRequest): unknown {
    const obj: any = {};
    if (message.postId !== undefined) {
      obj.postId = Math.round(message.postId);
    }
    if (message.postCommentId !== undefined) {
      obj.postCommentId = Math.round(message.postCommentId);
    }
    if (message.level !== undefined) {
      obj.level = Math.round(message.level);
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreatePostCommentRequest>, I>>(base?: I): CreatePostCommentRequest {
    return CreatePostCommentRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreatePostCommentRequest>, I>>(object: I): CreatePostCommentRequest {
    const message = createBaseCreatePostCommentRequest();
    message.postId = object.postId ?? 0;
    message.postCommentId = object.postCommentId ?? undefined;
    message.level = object.level ?? 0;
    message.message = object.message ?? "";
    return message;
  },
};

function createBaseDeletePostCommentRequest(): DeletePostCommentRequest {
  return { postCommentId: 0 };
}

export const DeletePostCommentRequest = {
  encode(message: DeletePostCommentRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.postCommentId !== 0) {
      writer.uint32(8).int64(message.postCommentId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeletePostCommentRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeletePostCommentRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.postCommentId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeletePostCommentRequest {
    return { postCommentId: isSet(object.postCommentId) ? globalThis.Number(object.postCommentId) : 0 };
  },

  toJSON(message: DeletePostCommentRequest): unknown {
    const obj: any = {};
    if (message.postCommentId !== undefined) {
      obj.postCommentId = Math.round(message.postCommentId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeletePostCommentRequest>, I>>(base?: I): DeletePostCommentRequest {
    return DeletePostCommentRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeletePostCommentRequest>, I>>(object: I): DeletePostCommentRequest {
    const message = createBaseDeletePostCommentRequest();
    message.postCommentId = object.postCommentId ?? 0;
    return message;
  },
};

function createBaseUpdatePostCommentRequest(): UpdatePostCommentRequest {
  return { postCommentId: 0, message: "" };
}

export const UpdatePostCommentRequest = {
  encode(message: UpdatePostCommentRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.postCommentId !== 0) {
      writer.uint32(8).int64(message.postCommentId);
    }
    if (message.message !== "") {
      writer.uint32(18).string(message.message);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdatePostCommentRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdatePostCommentRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.postCommentId = longToNumber(reader.int64() as Long);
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

  fromJSON(object: any): UpdatePostCommentRequest {
    return {
      postCommentId: isSet(object.postCommentId) ? globalThis.Number(object.postCommentId) : 0,
      message: isSet(object.message) ? globalThis.String(object.message) : "",
    };
  },

  toJSON(message: UpdatePostCommentRequest): unknown {
    const obj: any = {};
    if (message.postCommentId !== undefined) {
      obj.postCommentId = Math.round(message.postCommentId);
    }
    if (message.message !== undefined) {
      obj.message = message.message;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdatePostCommentRequest>, I>>(base?: I): UpdatePostCommentRequest {
    return UpdatePostCommentRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdatePostCommentRequest>, I>>(object: I): UpdatePostCommentRequest {
    const message = createBaseUpdatePostCommentRequest();
    message.postCommentId = object.postCommentId ?? 0;
    message.message = object.message ?? "";
    return message;
  },
};

function createBaseListPostCommentsRequest(): ListPostCommentsRequest {
  return { postId: 0, skip: 0, limit: 0 };
}

export const ListPostCommentsRequest = {
  encode(message: ListPostCommentsRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.postId !== 0) {
      writer.uint32(8).int64(message.postId);
    }
    if (message.skip !== 0) {
      writer.uint32(16).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(24).int32(message.limit);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPostCommentsRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPostCommentsRequest();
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
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListPostCommentsRequest {
    return {
      postId: isSet(object.postId) ? globalThis.Number(object.postId) : 0,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
    };
  },

  toJSON(message: ListPostCommentsRequest): unknown {
    const obj: any = {};
    if (message.postId !== undefined) {
      obj.postId = Math.round(message.postId);
    }
    if (message.skip !== undefined) {
      obj.skip = Math.round(message.skip);
    }
    if (message.limit !== undefined) {
      obj.limit = Math.round(message.limit);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPostCommentsRequest>, I>>(base?: I): ListPostCommentsRequest {
    return ListPostCommentsRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPostCommentsRequest>, I>>(object: I): ListPostCommentsRequest {
    const message = createBaseListPostCommentsRequest();
    message.postId = object.postId ?? 0;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    return message;
  },
};

function createBaseListPostCommentsResponse(): ListPostCommentsResponse {
  return { totalCount: 0, parentPostComments: [] };
}

export const ListPostCommentsResponse = {
  encode(message: ListPostCommentsResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.parentPostComments) {
      ParentPostComment.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPostCommentsResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPostCommentsResponse();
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

          message.parentPostComments.push(ParentPostComment.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListPostCommentsResponse {
    return {
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      parentPostComments: globalThis.Array.isArray(object?.parentPostComments)
        ? object.parentPostComments.map((e: any) => ParentPostComment.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListPostCommentsResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.parentPostComments?.length) {
      obj.parentPostComments = message.parentPostComments.map((e) => ParentPostComment.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPostCommentsResponse>, I>>(base?: I): ListPostCommentsResponse {
    return ListPostCommentsResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPostCommentsResponse>, I>>(object: I): ListPostCommentsResponse {
    const message = createBaseListPostCommentsResponse();
    message.totalCount = object.totalCount ?? 0;
    message.parentPostComments = object.parentPostComments?.map((e) => ParentPostComment.fromPartial(e)) || [];
    return message;
  },
};

function createBaseListPostCategoriesRequest(): ListPostCategoriesRequest {
  return { projectId: undefined, skip: 0, limit: 0 };
}

export const ListPostCategoriesRequest = {
  encode(message: ListPostCategoriesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.projectId !== undefined) {
      writer.uint32(8).int64(message.projectId);
    }
    if (message.skip !== 0) {
      writer.uint32(16).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(24).int32(message.limit);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPostCategoriesRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPostCategoriesRequest();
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
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListPostCategoriesRequest {
    return {
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : undefined,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
    };
  },

  toJSON(message: ListPostCategoriesRequest): unknown {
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
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPostCategoriesRequest>, I>>(base?: I): ListPostCategoriesRequest {
    return ListPostCategoriesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPostCategoriesRequest>, I>>(object: I): ListPostCategoriesRequest {
    const message = createBaseListPostCategoriesRequest();
    message.projectId = object.projectId ?? undefined;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    return message;
  },
};

function createBaseListPostCategoriesResponse(): ListPostCategoriesResponse {
  return { totalCount: 0, postCategories: [] };
}

export const ListPostCategoriesResponse = {
  encode(message: ListPostCategoriesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.postCategories) {
      PostCategory.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListPostCategoriesResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListPostCategoriesResponse();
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

          message.postCategories.push(PostCategory.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListPostCategoriesResponse {
    return {
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      postCategories: globalThis.Array.isArray(object?.postCategories)
        ? object.postCategories.map((e: any) => PostCategory.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListPostCategoriesResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.postCategories?.length) {
      obj.postCategories = message.postCategories.map((e) => PostCategory.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListPostCategoriesResponse>, I>>(base?: I): ListPostCategoriesResponse {
    return ListPostCategoriesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListPostCategoriesResponse>, I>>(object: I): ListPostCategoriesResponse {
    const message = createBaseListPostCategoriesResponse();
    message.totalCount = object.totalCount ?? 0;
    message.postCategories = object.postCategories?.map((e) => PostCategory.fromPartial(e)) || [];
    return message;
  },
};

export interface PostService {
  /** 이미지 업로드(url 이용을 위하여) common.proto로 이동? */
  UploadImage(request: UploadImageRequest): Promise<UploadImageResponse>;
  /** 게시글 생성 */
  CreatePost(request: CreatePostRequest): Promise<PostDetail>;
  /** 게시글 삭제 */
  DeletePost(request: DeletePostRequest): Promise<Empty>;
  /** 게시글 조회 */
  GetPost(request: GetPostRequest): Promise<PostDetail>;
  /** 게시글 업데이트 */
  UpdatePost(request: UpdatePostRequest): Promise<PostDetail>;
  /** 게시글 리스트 조회 */
  ListPosts(request: ListPostRequest): Promise<ListPostResponse>;
  /** 게시글 댓글 생성 */
  CreatePostComment(request: CreatePostCommentRequest): Promise<PostComment>;
  /** 게시글 댓글 삭제 */
  DeletePostComment(request: DeletePostCommentRequest): Promise<Empty>;
  /** 게시글 댓글 수정 */
  UpdatePostComment(request: UpdatePostCommentRequest): Promise<PostComment>;
  /** 게시글 댓글 리스트 조회 */
  ListPostComments(request: ListPostCommentsRequest): Promise<ListPostCommentsResponse>;
  /** 게시글 카테고리 리스트 조회 */
  ListPostCategories(request: ListPostCategoriesRequest): Promise<ListPostCategoriesResponse>;
}

export const PostServiceServiceName = "webtoon_viewer.rpc.v1.PostService";
export class PostServiceClientImpl implements PostService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || PostServiceServiceName;
    this.rpc = rpc;
    this.UploadImage = this.UploadImage.bind(this);
    this.CreatePost = this.CreatePost.bind(this);
    this.DeletePost = this.DeletePost.bind(this);
    this.GetPost = this.GetPost.bind(this);
    this.UpdatePost = this.UpdatePost.bind(this);
    this.ListPosts = this.ListPosts.bind(this);
    this.CreatePostComment = this.CreatePostComment.bind(this);
    this.DeletePostComment = this.DeletePostComment.bind(this);
    this.UpdatePostComment = this.UpdatePostComment.bind(this);
    this.ListPostComments = this.ListPostComments.bind(this);
    this.ListPostCategories = this.ListPostCategories.bind(this);
  }
  UploadImage(request: UploadImageRequest): Promise<UploadImageResponse> {
    const data = UploadImageRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UploadImage", data);
    return promise.then((data) => UploadImageResponse.decode(_m0.Reader.create(data)));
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

  ListPosts(request: ListPostRequest): Promise<ListPostResponse> {
    const data = ListPostRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListPosts", data);
    return promise.then((data) => ListPostResponse.decode(_m0.Reader.create(data)));
  }

  CreatePostComment(request: CreatePostCommentRequest): Promise<PostComment> {
    const data = CreatePostCommentRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreatePostComment", data);
    return promise.then((data) => PostComment.decode(_m0.Reader.create(data)));
  }

  DeletePostComment(request: DeletePostCommentRequest): Promise<Empty> {
    const data = DeletePostCommentRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeletePostComment", data);
    return promise.then((data) => Empty.decode(_m0.Reader.create(data)));
  }

  UpdatePostComment(request: UpdatePostCommentRequest): Promise<PostComment> {
    const data = UpdatePostCommentRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdatePostComment", data);
    return promise.then((data) => PostComment.decode(_m0.Reader.create(data)));
  }

  ListPostComments(request: ListPostCommentsRequest): Promise<ListPostCommentsResponse> {
    const data = ListPostCommentsRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListPostComments", data);
    return promise.then((data) => ListPostCommentsResponse.decode(_m0.Reader.create(data)));
  }

  ListPostCategories(request: ListPostCategoriesRequest): Promise<ListPostCategoriesResponse> {
    const data = ListPostCategoriesRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListPostCategories", data);
    return promise.then((data) => ListPostCategoriesResponse.decode(_m0.Reader.create(data)));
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
