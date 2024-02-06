# webtoon-viewer-idl

`npx buf generate` 실행하면 code stub이 생성됩니다.

## Convention

IDL 에서 권장하는 conventions

### RPC naming

- [Google AIP](https://google.aip.dev/general) 를 기본적으로 따라요
- 응답 메세지는 AIP 와 조금 다르게 `RpcNameResponse` 로 네이밍해요

_(리소스가 Book 이라고 했을 때 CRUD 에 대한 네이밍 예시)_

|  행위   | RPC 이름         |       요청 메세지       | 응답 메세지              | 설명                                          |
| :-----: | ---------------- | :---------------------: | ------------------------ | --------------------------------------------- |
|  List   | ListBooks        |    ListBooksRequest     | ListBooksResponse        | 리소스 복수개 조회                            |
|   Get   | GetBook          |     GetBookRequest      | GetBookResponse          | ID 와 같은 리소스의 Unique key 로 단일건 조회 |
|  Find   | FindBookByXXX    |  FindBookByXXXRequest   | FindBookByXXXResponse    | Unique key 가 아닌 필드로 복수개 조회(검색)   |
| FindOne | FindOneBookByXXX | FindOneBookByXXXRequest | FindOneBookByXXXResponse | Unique key 가 아닌 필드로 단건 조회(검색)     |
| Create  | CreateBook       |    CreateBookRequest    | CreateBookResponse       | 리소스 생성                                   |
| Update  | UpdateBook       |    UpdateBookRequest    | UpdateBookResponse       | 리소스 수정                                   |
| Delete  | DeleteBook       |    DeleteBookRequest    | DeleteBookResponse       | 리소스 삭제                                   |
