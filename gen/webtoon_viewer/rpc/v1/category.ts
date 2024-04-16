/* eslint-disable */
import Long from "long";
import _m0 from "protobufjs/minimal";
import { Empty } from "../../../google/protobuf/empty";
import { CategoryType, categoryTypeFromJSON, categoryTypeToJSON } from "./enum";
import { Category } from "./types";

export interface CreateCategoryRequest {
  /** Category 타입 */
  type: CategoryType;
  /** Category 명 */
  name: string;
}

export interface GetCategoryRequest {
  /** 조회할 Category ID (파라미터) */
  categoryId: number;
}

/** Category Obejct? */
export interface UpdateCategoryRequest {
  /** 수정할 Category ID (파라미터) */
  categoryId: number;
  /** Category 타입 */
  type: CategoryType;
  /** Category 명 */
  name: string;
}

export interface DeleteCategoryRequest {
  /** 삭제할 Category ID (파라미터) */
  categoryId: number;
}

export interface ListCategoriesRequest {
  /** Category Type으로 조회, 없으면 전체 */
  type?:
    | CategoryType
    | undefined;
  /** project_id의 type에 포함하는 카테고리 만 조회, 없으면 전체 */
  projectId?:
    | number
    | undefined;
  /** Category 조회를 시작 인덱스 (쿼리) */
  skip: number;
  /** Category 조회시 최대 조회 개수 (쿼리) */
  limit: number;
}

export interface ListCategoriesResponse {
  /** 전체 Category 개수 */
  totalCount: number;
  /** Category만을 배열 정보 */
  categories: Category[];
}

function createBaseCreateCategoryRequest(): CreateCategoryRequest {
  return { type: 0, name: "" };
}

export const CreateCategoryRequest = {
  encode(message: CreateCategoryRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.type !== 0) {
      writer.uint32(8).int32(message.type);
    }
    if (message.name !== "") {
      writer.uint32(18).string(message.name);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): CreateCategoryRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseCreateCategoryRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.type = reader.int32() as any;
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }

          message.name = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): CreateCategoryRequest {
    return {
      type: isSet(object.type) ? categoryTypeFromJSON(object.type) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: CreateCategoryRequest): unknown {
    const obj: any = {};
    if (message.type !== undefined) {
      obj.type = categoryTypeToJSON(message.type);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<CreateCategoryRequest>, I>>(base?: I): CreateCategoryRequest {
    return CreateCategoryRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<CreateCategoryRequest>, I>>(object: I): CreateCategoryRequest {
    const message = createBaseCreateCategoryRequest();
    message.type = object.type ?? 0;
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseGetCategoryRequest(): GetCategoryRequest {
  return { categoryId: 0 };
}

export const GetCategoryRequest = {
  encode(message: GetCategoryRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.categoryId !== 0) {
      writer.uint32(8).int64(message.categoryId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): GetCategoryRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseGetCategoryRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.categoryId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): GetCategoryRequest {
    return { categoryId: isSet(object.categoryId) ? globalThis.Number(object.categoryId) : 0 };
  },

  toJSON(message: GetCategoryRequest): unknown {
    const obj: any = {};
    if (message.categoryId !== undefined) {
      obj.categoryId = Math.round(message.categoryId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<GetCategoryRequest>, I>>(base?: I): GetCategoryRequest {
    return GetCategoryRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<GetCategoryRequest>, I>>(object: I): GetCategoryRequest {
    const message = createBaseGetCategoryRequest();
    message.categoryId = object.categoryId ?? 0;
    return message;
  },
};

function createBaseUpdateCategoryRequest(): UpdateCategoryRequest {
  return { categoryId: 0, type: 0, name: "" };
}

export const UpdateCategoryRequest = {
  encode(message: UpdateCategoryRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.categoryId !== 0) {
      writer.uint32(8).int64(message.categoryId);
    }
    if (message.type !== 0) {
      writer.uint32(16).int32(message.type);
    }
    if (message.name !== "") {
      writer.uint32(26).string(message.name);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): UpdateCategoryRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseUpdateCategoryRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.categoryId = longToNumber(reader.int64() as Long);
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.type = reader.int32() as any;
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }

          message.name = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): UpdateCategoryRequest {
    return {
      categoryId: isSet(object.categoryId) ? globalThis.Number(object.categoryId) : 0,
      type: isSet(object.type) ? categoryTypeFromJSON(object.type) : 0,
      name: isSet(object.name) ? globalThis.String(object.name) : "",
    };
  },

  toJSON(message: UpdateCategoryRequest): unknown {
    const obj: any = {};
    if (message.categoryId !== undefined) {
      obj.categoryId = Math.round(message.categoryId);
    }
    if (message.type !== undefined) {
      obj.type = categoryTypeToJSON(message.type);
    }
    if (message.name !== undefined) {
      obj.name = message.name;
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<UpdateCategoryRequest>, I>>(base?: I): UpdateCategoryRequest {
    return UpdateCategoryRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<UpdateCategoryRequest>, I>>(object: I): UpdateCategoryRequest {
    const message = createBaseUpdateCategoryRequest();
    message.categoryId = object.categoryId ?? 0;
    message.type = object.type ?? 0;
    message.name = object.name ?? "";
    return message;
  },
};

function createBaseDeleteCategoryRequest(): DeleteCategoryRequest {
  return { categoryId: 0 };
}

export const DeleteCategoryRequest = {
  encode(message: DeleteCategoryRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.categoryId !== 0) {
      writer.uint32(8).int64(message.categoryId);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): DeleteCategoryRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseDeleteCategoryRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.categoryId = longToNumber(reader.int64() as Long);
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): DeleteCategoryRequest {
    return { categoryId: isSet(object.categoryId) ? globalThis.Number(object.categoryId) : 0 };
  },

  toJSON(message: DeleteCategoryRequest): unknown {
    const obj: any = {};
    if (message.categoryId !== undefined) {
      obj.categoryId = Math.round(message.categoryId);
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<DeleteCategoryRequest>, I>>(base?: I): DeleteCategoryRequest {
    return DeleteCategoryRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<DeleteCategoryRequest>, I>>(object: I): DeleteCategoryRequest {
    const message = createBaseDeleteCategoryRequest();
    message.categoryId = object.categoryId ?? 0;
    return message;
  },
};

function createBaseListCategoriesRequest(): ListCategoriesRequest {
  return { type: undefined, projectId: undefined, skip: 0, limit: 0 };
}

export const ListCategoriesRequest = {
  encode(message: ListCategoriesRequest, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.type !== undefined) {
      writer.uint32(8).int32(message.type);
    }
    if (message.projectId !== undefined) {
      writer.uint32(16).int64(message.projectId);
    }
    if (message.skip !== 0) {
      writer.uint32(24).int32(message.skip);
    }
    if (message.limit !== 0) {
      writer.uint32(32).int32(message.limit);
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListCategoriesRequest {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListCategoriesRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }

          message.type = reader.int32() as any;
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }

          message.projectId = longToNumber(reader.int64() as Long);
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }

          message.skip = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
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

  fromJSON(object: any): ListCategoriesRequest {
    return {
      type: isSet(object.type) ? categoryTypeFromJSON(object.type) : undefined,
      projectId: isSet(object.projectId) ? globalThis.Number(object.projectId) : undefined,
      skip: isSet(object.skip) ? globalThis.Number(object.skip) : 0,
      limit: isSet(object.limit) ? globalThis.Number(object.limit) : 0,
    };
  },

  toJSON(message: ListCategoriesRequest): unknown {
    const obj: any = {};
    if (message.type !== undefined) {
      obj.type = categoryTypeToJSON(message.type);
    }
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

  create<I extends Exact<DeepPartial<ListCategoriesRequest>, I>>(base?: I): ListCategoriesRequest {
    return ListCategoriesRequest.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListCategoriesRequest>, I>>(object: I): ListCategoriesRequest {
    const message = createBaseListCategoriesRequest();
    message.type = object.type ?? undefined;
    message.projectId = object.projectId ?? undefined;
    message.skip = object.skip ?? 0;
    message.limit = object.limit ?? 0;
    return message;
  },
};

function createBaseListCategoriesResponse(): ListCategoriesResponse {
  return { totalCount: 0, categories: [] };
}

export const ListCategoriesResponse = {
  encode(message: ListCategoriesResponse, writer: _m0.Writer = _m0.Writer.create()): _m0.Writer {
    if (message.totalCount !== 0) {
      writer.uint32(8).int32(message.totalCount);
    }
    for (const v of message.categories) {
      Category.encode(v!, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },

  decode(input: _m0.Reader | Uint8Array, length?: number): ListCategoriesResponse {
    const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
    let end = length === undefined ? reader.len : reader.pos + length;
    const message = createBaseListCategoriesResponse();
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

          message.categories.push(Category.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },

  fromJSON(object: any): ListCategoriesResponse {
    return {
      totalCount: isSet(object.totalCount) ? globalThis.Number(object.totalCount) : 0,
      categories: globalThis.Array.isArray(object?.categories)
        ? object.categories.map((e: any) => Category.fromJSON(e))
        : [],
    };
  },

  toJSON(message: ListCategoriesResponse): unknown {
    const obj: any = {};
    if (message.totalCount !== undefined) {
      obj.totalCount = Math.round(message.totalCount);
    }
    if (message.categories?.length) {
      obj.categories = message.categories.map((e) => Category.toJSON(e));
    }
    return obj;
  },

  create<I extends Exact<DeepPartial<ListCategoriesResponse>, I>>(base?: I): ListCategoriesResponse {
    return ListCategoriesResponse.fromPartial(base ?? ({} as any));
  },
  fromPartial<I extends Exact<DeepPartial<ListCategoriesResponse>, I>>(object: I): ListCategoriesResponse {
    const message = createBaseListCategoriesResponse();
    message.totalCount = object.totalCount ?? 0;
    message.categories = object.categories?.map((e) => Category.fromPartial(e)) || [];
    return message;
  },
};

export interface CategoryService {
  /** Category 생성 */
  CreateCategory(request: CreateCategoryRequest): Promise<Category>;
  /** Category 업데이트 */
  UpdateCategory(request: UpdateCategoryRequest): Promise<Category>;
  /** Category 조회 */
  GetCategory(request: GetCategoryRequest): Promise<Category>;
  /** Category 삭제 */
  DeleteCategory(request: DeleteCategoryRequest): Promise<Empty>;
  /** Category 리스트 조회 */
  ListCategories(request: ListCategoriesRequest): Promise<ListCategoriesResponse>;
}

export const CategoryServiceServiceName = "webtoon_viewer.rpc.v1.CategoryService";
export class CategoryServiceClientImpl implements CategoryService {
  private readonly rpc: Rpc;
  private readonly service: string;
  constructor(rpc: Rpc, opts?: { service?: string }) {
    this.service = opts?.service || CategoryServiceServiceName;
    this.rpc = rpc;
    this.CreateCategory = this.CreateCategory.bind(this);
    this.UpdateCategory = this.UpdateCategory.bind(this);
    this.GetCategory = this.GetCategory.bind(this);
    this.DeleteCategory = this.DeleteCategory.bind(this);
    this.ListCategories = this.ListCategories.bind(this);
  }
  CreateCategory(request: CreateCategoryRequest): Promise<Category> {
    const data = CreateCategoryRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "CreateCategory", data);
    return promise.then((data) => Category.decode(_m0.Reader.create(data)));
  }

  UpdateCategory(request: UpdateCategoryRequest): Promise<Category> {
    const data = UpdateCategoryRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "UpdateCategory", data);
    return promise.then((data) => Category.decode(_m0.Reader.create(data)));
  }

  GetCategory(request: GetCategoryRequest): Promise<Category> {
    const data = GetCategoryRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "GetCategory", data);
    return promise.then((data) => Category.decode(_m0.Reader.create(data)));
  }

  DeleteCategory(request: DeleteCategoryRequest): Promise<Empty> {
    const data = DeleteCategoryRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "DeleteCategory", data);
    return promise.then((data) => Empty.decode(_m0.Reader.create(data)));
  }

  ListCategories(request: ListCategoriesRequest): Promise<ListCategoriesResponse> {
    const data = ListCategoriesRequest.encode(request).finish();
    const promise = this.rpc.request(this.service, "ListCategories", data);
    return promise.then((data) => ListCategoriesResponse.decode(_m0.Reader.create(data)));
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
