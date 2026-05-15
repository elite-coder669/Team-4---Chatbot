
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model ChatSession
 * 
 */
export type ChatSession = $Result.DefaultSelection<Prisma.$ChatSessionPayload>
/**
 * Model RollingMemory
 * 
 */
export type RollingMemory = $Result.DefaultSelection<Prisma.$RollingMemoryPayload>
/**
 * Model LookupMemory
 * 
 */
export type LookupMemory = $Result.DefaultSelection<Prisma.$LookupMemoryPayload>
/**
 * Model LedgerMemory
 * 
 */
export type LedgerMemory = $Result.DefaultSelection<Prisma.$LedgerMemoryPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chatSession`: Exposes CRUD operations for the **ChatSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ChatSessions
    * const chatSessions = await prisma.chatSession.findMany()
    * ```
    */
  get chatSession(): Prisma.ChatSessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rollingMemory`: Exposes CRUD operations for the **RollingMemory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RollingMemories
    * const rollingMemories = await prisma.rollingMemory.findMany()
    * ```
    */
  get rollingMemory(): Prisma.RollingMemoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.lookupMemory`: Exposes CRUD operations for the **LookupMemory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LookupMemories
    * const lookupMemories = await prisma.lookupMemory.findMany()
    * ```
    */
  get lookupMemory(): Prisma.LookupMemoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.ledgerMemory`: Exposes CRUD operations for the **LedgerMemory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LedgerMemories
    * const ledgerMemories = await prisma.ledgerMemory.findMany()
    * ```
    */
  get ledgerMemory(): Prisma.LedgerMemoryDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    ChatSession: 'ChatSession',
    RollingMemory: 'RollingMemory',
    LookupMemory: 'LookupMemory',
    LedgerMemory: 'LedgerMemory'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "chatSession" | "rollingMemory" | "lookupMemory" | "ledgerMemory"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      ChatSession: {
        payload: Prisma.$ChatSessionPayload<ExtArgs>
        fields: Prisma.ChatSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ChatSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ChatSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload>
          }
          findFirst: {
            args: Prisma.ChatSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ChatSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload>
          }
          findMany: {
            args: Prisma.ChatSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload>[]
          }
          create: {
            args: Prisma.ChatSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload>
          }
          createMany: {
            args: Prisma.ChatSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ChatSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload>[]
          }
          delete: {
            args: Prisma.ChatSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload>
          }
          update: {
            args: Prisma.ChatSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload>
          }
          deleteMany: {
            args: Prisma.ChatSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ChatSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ChatSessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload>[]
          }
          upsert: {
            args: Prisma.ChatSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChatSessionPayload>
          }
          aggregate: {
            args: Prisma.ChatSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChatSession>
          }
          groupBy: {
            args: Prisma.ChatSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChatSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ChatSessionCountArgs<ExtArgs>
            result: $Utils.Optional<ChatSessionCountAggregateOutputType> | number
          }
        }
      }
      RollingMemory: {
        payload: Prisma.$RollingMemoryPayload<ExtArgs>
        fields: Prisma.RollingMemoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RollingMemoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RollingMemoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload>
          }
          findFirst: {
            args: Prisma.RollingMemoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RollingMemoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload>
          }
          findMany: {
            args: Prisma.RollingMemoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload>[]
          }
          create: {
            args: Prisma.RollingMemoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload>
          }
          createMany: {
            args: Prisma.RollingMemoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RollingMemoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload>[]
          }
          delete: {
            args: Prisma.RollingMemoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload>
          }
          update: {
            args: Prisma.RollingMemoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload>
          }
          deleteMany: {
            args: Prisma.RollingMemoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RollingMemoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RollingMemoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload>[]
          }
          upsert: {
            args: Prisma.RollingMemoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RollingMemoryPayload>
          }
          aggregate: {
            args: Prisma.RollingMemoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRollingMemory>
          }
          groupBy: {
            args: Prisma.RollingMemoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<RollingMemoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.RollingMemoryCountArgs<ExtArgs>
            result: $Utils.Optional<RollingMemoryCountAggregateOutputType> | number
          }
        }
      }
      LookupMemory: {
        payload: Prisma.$LookupMemoryPayload<ExtArgs>
        fields: Prisma.LookupMemoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LookupMemoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LookupMemoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload>
          }
          findFirst: {
            args: Prisma.LookupMemoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LookupMemoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload>
          }
          findMany: {
            args: Prisma.LookupMemoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload>[]
          }
          create: {
            args: Prisma.LookupMemoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload>
          }
          createMany: {
            args: Prisma.LookupMemoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LookupMemoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload>[]
          }
          delete: {
            args: Prisma.LookupMemoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload>
          }
          update: {
            args: Prisma.LookupMemoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload>
          }
          deleteMany: {
            args: Prisma.LookupMemoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LookupMemoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LookupMemoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload>[]
          }
          upsert: {
            args: Prisma.LookupMemoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LookupMemoryPayload>
          }
          aggregate: {
            args: Prisma.LookupMemoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLookupMemory>
          }
          groupBy: {
            args: Prisma.LookupMemoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<LookupMemoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.LookupMemoryCountArgs<ExtArgs>
            result: $Utils.Optional<LookupMemoryCountAggregateOutputType> | number
          }
        }
      }
      LedgerMemory: {
        payload: Prisma.$LedgerMemoryPayload<ExtArgs>
        fields: Prisma.LedgerMemoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LedgerMemoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LedgerMemoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload>
          }
          findFirst: {
            args: Prisma.LedgerMemoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LedgerMemoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload>
          }
          findMany: {
            args: Prisma.LedgerMemoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload>[]
          }
          create: {
            args: Prisma.LedgerMemoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload>
          }
          createMany: {
            args: Prisma.LedgerMemoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LedgerMemoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload>[]
          }
          delete: {
            args: Prisma.LedgerMemoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload>
          }
          update: {
            args: Prisma.LedgerMemoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload>
          }
          deleteMany: {
            args: Prisma.LedgerMemoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LedgerMemoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LedgerMemoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload>[]
          }
          upsert: {
            args: Prisma.LedgerMemoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LedgerMemoryPayload>
          }
          aggregate: {
            args: Prisma.LedgerMemoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLedgerMemory>
          }
          groupBy: {
            args: Prisma.LedgerMemoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<LedgerMemoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.LedgerMemoryCountArgs<ExtArgs>
            result: $Utils.Optional<LedgerMemoryCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    chatSession?: ChatSessionOmit
    rollingMemory?: RollingMemoryOmit
    lookupMemory?: LookupMemoryOmit
    ledgerMemory?: LedgerMemoryOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    chatSessions: number
    rollingMemories: number
    lookupMemories: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chatSessions?: boolean | UserCountOutputTypeCountChatSessionsArgs
    rollingMemories?: boolean | UserCountOutputTypeCountRollingMemoriesArgs
    lookupMemories?: boolean | UserCountOutputTypeCountLookupMemoriesArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountChatSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChatSessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRollingMemoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RollingMemoryWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountLookupMemoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LookupMemoryWhereInput
  }


  /**
   * Count Type ChatSessionCountOutputType
   */

  export type ChatSessionCountOutputType = {
    rollingMemories: number
    lookupMemories: number
  }

  export type ChatSessionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rollingMemories?: boolean | ChatSessionCountOutputTypeCountRollingMemoriesArgs
    lookupMemories?: boolean | ChatSessionCountOutputTypeCountLookupMemoriesArgs
  }

  // Custom InputTypes
  /**
   * ChatSessionCountOutputType without action
   */
  export type ChatSessionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSessionCountOutputType
     */
    select?: ChatSessionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ChatSessionCountOutputType without action
   */
  export type ChatSessionCountOutputTypeCountRollingMemoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RollingMemoryWhereInput
  }

  /**
   * ChatSessionCountOutputType without action
   */
  export type ChatSessionCountOutputTypeCountLookupMemoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LookupMemoryWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    createdAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    createdAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    createdAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    createdAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    createdAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    createdAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string
    email: string
    password: string | null
    createdAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    chatSessions?: boolean | User$chatSessionsArgs<ExtArgs>
    rollingMemories?: boolean | User$rollingMemoriesArgs<ExtArgs>
    lookupMemories?: boolean | User$lookupMemoriesArgs<ExtArgs>
    ledger?: boolean | User$ledgerArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "password" | "createdAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chatSessions?: boolean | User$chatSessionsArgs<ExtArgs>
    rollingMemories?: boolean | User$rollingMemoriesArgs<ExtArgs>
    lookupMemories?: boolean | User$lookupMemoriesArgs<ExtArgs>
    ledger?: boolean | User$ledgerArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      chatSessions: Prisma.$ChatSessionPayload<ExtArgs>[]
      rollingMemories: Prisma.$RollingMemoryPayload<ExtArgs>[]
      lookupMemories: Prisma.$LookupMemoryPayload<ExtArgs>[]
      ledger: Prisma.$LedgerMemoryPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      email: string
      password: string | null
      createdAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    chatSessions<T extends User$chatSessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$chatSessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    rollingMemories<T extends User$rollingMemoriesArgs<ExtArgs> = {}>(args?: Subset<T, User$rollingMemoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    lookupMemories<T extends User$lookupMemoriesArgs<ExtArgs> = {}>(args?: Subset<T, User$lookupMemoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ledger<T extends User$ledgerArgs<ExtArgs> = {}>(args?: Subset<T, User$ledgerArgs<ExtArgs>>): Prisma__LedgerMemoryClient<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.chatSessions
   */
  export type User$chatSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    where?: ChatSessionWhereInput
    orderBy?: ChatSessionOrderByWithRelationInput | ChatSessionOrderByWithRelationInput[]
    cursor?: ChatSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatSessionScalarFieldEnum | ChatSessionScalarFieldEnum[]
  }

  /**
   * User.rollingMemories
   */
  export type User$rollingMemoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    where?: RollingMemoryWhereInput
    orderBy?: RollingMemoryOrderByWithRelationInput | RollingMemoryOrderByWithRelationInput[]
    cursor?: RollingMemoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RollingMemoryScalarFieldEnum | RollingMemoryScalarFieldEnum[]
  }

  /**
   * User.lookupMemories
   */
  export type User$lookupMemoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    where?: LookupMemoryWhereInput
    orderBy?: LookupMemoryOrderByWithRelationInput | LookupMemoryOrderByWithRelationInput[]
    cursor?: LookupMemoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LookupMemoryScalarFieldEnum | LookupMemoryScalarFieldEnum[]
  }

  /**
   * User.ledger
   */
  export type User$ledgerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    where?: LedgerMemoryWhereInput
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model ChatSession
   */

  export type AggregateChatSession = {
    _count: ChatSessionCountAggregateOutputType | null
    _min: ChatSessionMinAggregateOutputType | null
    _max: ChatSessionMaxAggregateOutputType | null
  }

  export type ChatSessionMinAggregateOutputType = {
    id: string | null
    title: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
  }

  export type ChatSessionMaxAggregateOutputType = {
    id: string | null
    title: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
  }

  export type ChatSessionCountAggregateOutputType = {
    id: number
    title: number
    createdAt: number
    updatedAt: number
    userId: number
    _all: number
  }


  export type ChatSessionMinAggregateInputType = {
    id?: true
    title?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
  }

  export type ChatSessionMaxAggregateInputType = {
    id?: true
    title?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
  }

  export type ChatSessionCountAggregateInputType = {
    id?: true
    title?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    _all?: true
  }

  export type ChatSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChatSession to aggregate.
     */
    where?: ChatSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatSessions to fetch.
     */
    orderBy?: ChatSessionOrderByWithRelationInput | ChatSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ChatSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ChatSessions
    **/
    _count?: true | ChatSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChatSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChatSessionMaxAggregateInputType
  }

  export type GetChatSessionAggregateType<T extends ChatSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateChatSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChatSession[P]>
      : GetScalarType<T[P], AggregateChatSession[P]>
  }




  export type ChatSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChatSessionWhereInput
    orderBy?: ChatSessionOrderByWithAggregationInput | ChatSessionOrderByWithAggregationInput[]
    by: ChatSessionScalarFieldEnum[] | ChatSessionScalarFieldEnum
    having?: ChatSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChatSessionCountAggregateInputType | true
    _min?: ChatSessionMinAggregateInputType
    _max?: ChatSessionMaxAggregateInputType
  }

  export type ChatSessionGroupByOutputType = {
    id: string
    title: string
    createdAt: Date
    updatedAt: Date
    userId: string
    _count: ChatSessionCountAggregateOutputType | null
    _min: ChatSessionMinAggregateOutputType | null
    _max: ChatSessionMaxAggregateOutputType | null
  }

  type GetChatSessionGroupByPayload<T extends ChatSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChatSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChatSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChatSessionGroupByOutputType[P]>
            : GetScalarType<T[P], ChatSessionGroupByOutputType[P]>
        }
      >
    >


  export type ChatSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    rollingMemories?: boolean | ChatSession$rollingMemoriesArgs<ExtArgs>
    lookupMemories?: boolean | ChatSession$lookupMemoriesArgs<ExtArgs>
    _count?: boolean | ChatSessionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatSession"]>

  export type ChatSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatSession"]>

  export type ChatSessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatSession"]>

  export type ChatSessionSelectScalar = {
    id?: boolean
    title?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
  }

  export type ChatSessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "createdAt" | "updatedAt" | "userId", ExtArgs["result"]["chatSession"]>
  export type ChatSessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    rollingMemories?: boolean | ChatSession$rollingMemoriesArgs<ExtArgs>
    lookupMemories?: boolean | ChatSession$lookupMemoriesArgs<ExtArgs>
    _count?: boolean | ChatSessionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ChatSessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ChatSessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ChatSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ChatSession"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      rollingMemories: Prisma.$RollingMemoryPayload<ExtArgs>[]
      lookupMemories: Prisma.$LookupMemoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      createdAt: Date
      updatedAt: Date
      userId: string
    }, ExtArgs["result"]["chatSession"]>
    composites: {}
  }

  type ChatSessionGetPayload<S extends boolean | null | undefined | ChatSessionDefaultArgs> = $Result.GetResult<Prisma.$ChatSessionPayload, S>

  type ChatSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ChatSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChatSessionCountAggregateInputType | true
    }

  export interface ChatSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ChatSession'], meta: { name: 'ChatSession' } }
    /**
     * Find zero or one ChatSession that matches the filter.
     * @param {ChatSessionFindUniqueArgs} args - Arguments to find a ChatSession
     * @example
     * // Get one ChatSession
     * const chatSession = await prisma.chatSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ChatSessionFindUniqueArgs>(args: SelectSubset<T, ChatSessionFindUniqueArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ChatSession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ChatSessionFindUniqueOrThrowArgs} args - Arguments to find a ChatSession
     * @example
     * // Get one ChatSession
     * const chatSession = await prisma.chatSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ChatSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, ChatSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChatSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSessionFindFirstArgs} args - Arguments to find a ChatSession
     * @example
     * // Get one ChatSession
     * const chatSession = await prisma.chatSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ChatSessionFindFirstArgs>(args?: SelectSubset<T, ChatSessionFindFirstArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChatSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSessionFindFirstOrThrowArgs} args - Arguments to find a ChatSession
     * @example
     * // Get one ChatSession
     * const chatSession = await prisma.chatSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ChatSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, ChatSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChatSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ChatSessions
     * const chatSessions = await prisma.chatSession.findMany()
     * 
     * // Get first 10 ChatSessions
     * const chatSessions = await prisma.chatSession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chatSessionWithIdOnly = await prisma.chatSession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ChatSessionFindManyArgs>(args?: SelectSubset<T, ChatSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ChatSession.
     * @param {ChatSessionCreateArgs} args - Arguments to create a ChatSession.
     * @example
     * // Create one ChatSession
     * const ChatSession = await prisma.chatSession.create({
     *   data: {
     *     // ... data to create a ChatSession
     *   }
     * })
     * 
     */
    create<T extends ChatSessionCreateArgs>(args: SelectSubset<T, ChatSessionCreateArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ChatSessions.
     * @param {ChatSessionCreateManyArgs} args - Arguments to create many ChatSessions.
     * @example
     * // Create many ChatSessions
     * const chatSession = await prisma.chatSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ChatSessionCreateManyArgs>(args?: SelectSubset<T, ChatSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ChatSessions and returns the data saved in the database.
     * @param {ChatSessionCreateManyAndReturnArgs} args - Arguments to create many ChatSessions.
     * @example
     * // Create many ChatSessions
     * const chatSession = await prisma.chatSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ChatSessions and only return the `id`
     * const chatSessionWithIdOnly = await prisma.chatSession.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ChatSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, ChatSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ChatSession.
     * @param {ChatSessionDeleteArgs} args - Arguments to delete one ChatSession.
     * @example
     * // Delete one ChatSession
     * const ChatSession = await prisma.chatSession.delete({
     *   where: {
     *     // ... filter to delete one ChatSession
     *   }
     * })
     * 
     */
    delete<T extends ChatSessionDeleteArgs>(args: SelectSubset<T, ChatSessionDeleteArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ChatSession.
     * @param {ChatSessionUpdateArgs} args - Arguments to update one ChatSession.
     * @example
     * // Update one ChatSession
     * const chatSession = await prisma.chatSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ChatSessionUpdateArgs>(args: SelectSubset<T, ChatSessionUpdateArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ChatSessions.
     * @param {ChatSessionDeleteManyArgs} args - Arguments to filter ChatSessions to delete.
     * @example
     * // Delete a few ChatSessions
     * const { count } = await prisma.chatSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ChatSessionDeleteManyArgs>(args?: SelectSubset<T, ChatSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChatSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ChatSessions
     * const chatSession = await prisma.chatSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ChatSessionUpdateManyArgs>(args: SelectSubset<T, ChatSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChatSessions and returns the data updated in the database.
     * @param {ChatSessionUpdateManyAndReturnArgs} args - Arguments to update many ChatSessions.
     * @example
     * // Update many ChatSessions
     * const chatSession = await prisma.chatSession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ChatSessions and only return the `id`
     * const chatSessionWithIdOnly = await prisma.chatSession.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ChatSessionUpdateManyAndReturnArgs>(args: SelectSubset<T, ChatSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ChatSession.
     * @param {ChatSessionUpsertArgs} args - Arguments to update or create a ChatSession.
     * @example
     * // Update or create a ChatSession
     * const chatSession = await prisma.chatSession.upsert({
     *   create: {
     *     // ... data to create a ChatSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ChatSession we want to update
     *   }
     * })
     */
    upsert<T extends ChatSessionUpsertArgs>(args: SelectSubset<T, ChatSessionUpsertArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ChatSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSessionCountArgs} args - Arguments to filter ChatSessions to count.
     * @example
     * // Count the number of ChatSessions
     * const count = await prisma.chatSession.count({
     *   where: {
     *     // ... the filter for the ChatSessions we want to count
     *   }
     * })
    **/
    count<T extends ChatSessionCountArgs>(
      args?: Subset<T, ChatSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChatSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ChatSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChatSessionAggregateArgs>(args: Subset<T, ChatSessionAggregateArgs>): Prisma.PrismaPromise<GetChatSessionAggregateType<T>>

    /**
     * Group by ChatSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatSessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ChatSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ChatSessionGroupByArgs['orderBy'] }
        : { orderBy?: ChatSessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ChatSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ChatSession model
   */
  readonly fields: ChatSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ChatSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ChatSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    rollingMemories<T extends ChatSession$rollingMemoriesArgs<ExtArgs> = {}>(args?: Subset<T, ChatSession$rollingMemoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    lookupMemories<T extends ChatSession$lookupMemoriesArgs<ExtArgs> = {}>(args?: Subset<T, ChatSession$lookupMemoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ChatSession model
   */
  interface ChatSessionFieldRefs {
    readonly id: FieldRef<"ChatSession", 'String'>
    readonly title: FieldRef<"ChatSession", 'String'>
    readonly createdAt: FieldRef<"ChatSession", 'DateTime'>
    readonly updatedAt: FieldRef<"ChatSession", 'DateTime'>
    readonly userId: FieldRef<"ChatSession", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ChatSession findUnique
   */
  export type ChatSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    /**
     * Filter, which ChatSession to fetch.
     */
    where: ChatSessionWhereUniqueInput
  }

  /**
   * ChatSession findUniqueOrThrow
   */
  export type ChatSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    /**
     * Filter, which ChatSession to fetch.
     */
    where: ChatSessionWhereUniqueInput
  }

  /**
   * ChatSession findFirst
   */
  export type ChatSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    /**
     * Filter, which ChatSession to fetch.
     */
    where?: ChatSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatSessions to fetch.
     */
    orderBy?: ChatSessionOrderByWithRelationInput | ChatSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChatSessions.
     */
    cursor?: ChatSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChatSessions.
     */
    distinct?: ChatSessionScalarFieldEnum | ChatSessionScalarFieldEnum[]
  }

  /**
   * ChatSession findFirstOrThrow
   */
  export type ChatSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    /**
     * Filter, which ChatSession to fetch.
     */
    where?: ChatSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatSessions to fetch.
     */
    orderBy?: ChatSessionOrderByWithRelationInput | ChatSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChatSessions.
     */
    cursor?: ChatSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChatSessions.
     */
    distinct?: ChatSessionScalarFieldEnum | ChatSessionScalarFieldEnum[]
  }

  /**
   * ChatSession findMany
   */
  export type ChatSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    /**
     * Filter, which ChatSessions to fetch.
     */
    where?: ChatSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChatSessions to fetch.
     */
    orderBy?: ChatSessionOrderByWithRelationInput | ChatSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ChatSessions.
     */
    cursor?: ChatSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChatSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChatSessions.
     */
    skip?: number
    distinct?: ChatSessionScalarFieldEnum | ChatSessionScalarFieldEnum[]
  }

  /**
   * ChatSession create
   */
  export type ChatSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    /**
     * The data needed to create a ChatSession.
     */
    data: XOR<ChatSessionCreateInput, ChatSessionUncheckedCreateInput>
  }

  /**
   * ChatSession createMany
   */
  export type ChatSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ChatSessions.
     */
    data: ChatSessionCreateManyInput | ChatSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ChatSession createManyAndReturn
   */
  export type ChatSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * The data used to create many ChatSessions.
     */
    data: ChatSessionCreateManyInput | ChatSessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChatSession update
   */
  export type ChatSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    /**
     * The data needed to update a ChatSession.
     */
    data: XOR<ChatSessionUpdateInput, ChatSessionUncheckedUpdateInput>
    /**
     * Choose, which ChatSession to update.
     */
    where: ChatSessionWhereUniqueInput
  }

  /**
   * ChatSession updateMany
   */
  export type ChatSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ChatSessions.
     */
    data: XOR<ChatSessionUpdateManyMutationInput, ChatSessionUncheckedUpdateManyInput>
    /**
     * Filter which ChatSessions to update
     */
    where?: ChatSessionWhereInput
    /**
     * Limit how many ChatSessions to update.
     */
    limit?: number
  }

  /**
   * ChatSession updateManyAndReturn
   */
  export type ChatSessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * The data used to update ChatSessions.
     */
    data: XOR<ChatSessionUpdateManyMutationInput, ChatSessionUncheckedUpdateManyInput>
    /**
     * Filter which ChatSessions to update
     */
    where?: ChatSessionWhereInput
    /**
     * Limit how many ChatSessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChatSession upsert
   */
  export type ChatSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    /**
     * The filter to search for the ChatSession to update in case it exists.
     */
    where: ChatSessionWhereUniqueInput
    /**
     * In case the ChatSession found by the `where` argument doesn't exist, create a new ChatSession with this data.
     */
    create: XOR<ChatSessionCreateInput, ChatSessionUncheckedCreateInput>
    /**
     * In case the ChatSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ChatSessionUpdateInput, ChatSessionUncheckedUpdateInput>
  }

  /**
   * ChatSession delete
   */
  export type ChatSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
    /**
     * Filter which ChatSession to delete.
     */
    where: ChatSessionWhereUniqueInput
  }

  /**
   * ChatSession deleteMany
   */
  export type ChatSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChatSessions to delete
     */
    where?: ChatSessionWhereInput
    /**
     * Limit how many ChatSessions to delete.
     */
    limit?: number
  }

  /**
   * ChatSession.rollingMemories
   */
  export type ChatSession$rollingMemoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    where?: RollingMemoryWhereInput
    orderBy?: RollingMemoryOrderByWithRelationInput | RollingMemoryOrderByWithRelationInput[]
    cursor?: RollingMemoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RollingMemoryScalarFieldEnum | RollingMemoryScalarFieldEnum[]
  }

  /**
   * ChatSession.lookupMemories
   */
  export type ChatSession$lookupMemoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    where?: LookupMemoryWhereInput
    orderBy?: LookupMemoryOrderByWithRelationInput | LookupMemoryOrderByWithRelationInput[]
    cursor?: LookupMemoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LookupMemoryScalarFieldEnum | LookupMemoryScalarFieldEnum[]
  }

  /**
   * ChatSession without action
   */
  export type ChatSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatSession
     */
    select?: ChatSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChatSession
     */
    omit?: ChatSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChatSessionInclude<ExtArgs> | null
  }


  /**
   * Model RollingMemory
   */

  export type AggregateRollingMemory = {
    _count: RollingMemoryCountAggregateOutputType | null
    _avg: RollingMemoryAvgAggregateOutputType | null
    _sum: RollingMemorySumAggregateOutputType | null
    _min: RollingMemoryMinAggregateOutputType | null
    _max: RollingMemoryMaxAggregateOutputType | null
  }

  export type RollingMemoryAvgAggregateOutputType = {
    intensity: number | null
  }

  export type RollingMemorySumAggregateOutputType = {
    intensity: number | null
  }

  export type RollingMemoryMinAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    message: string | null
    assistantReply: string | null
    emotion: string | null
    intensity: number | null
    userId: string | null
    sessionId: string | null
  }

  export type RollingMemoryMaxAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    message: string | null
    assistantReply: string | null
    emotion: string | null
    intensity: number | null
    userId: string | null
    sessionId: string | null
  }

  export type RollingMemoryCountAggregateOutputType = {
    id: number
    timestamp: number
    message: number
    assistantReply: number
    emotion: number
    intensity: number
    userId: number
    sessionId: number
    _all: number
  }


  export type RollingMemoryAvgAggregateInputType = {
    intensity?: true
  }

  export type RollingMemorySumAggregateInputType = {
    intensity?: true
  }

  export type RollingMemoryMinAggregateInputType = {
    id?: true
    timestamp?: true
    message?: true
    assistantReply?: true
    emotion?: true
    intensity?: true
    userId?: true
    sessionId?: true
  }

  export type RollingMemoryMaxAggregateInputType = {
    id?: true
    timestamp?: true
    message?: true
    assistantReply?: true
    emotion?: true
    intensity?: true
    userId?: true
    sessionId?: true
  }

  export type RollingMemoryCountAggregateInputType = {
    id?: true
    timestamp?: true
    message?: true
    assistantReply?: true
    emotion?: true
    intensity?: true
    userId?: true
    sessionId?: true
    _all?: true
  }

  export type RollingMemoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RollingMemory to aggregate.
     */
    where?: RollingMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RollingMemories to fetch.
     */
    orderBy?: RollingMemoryOrderByWithRelationInput | RollingMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RollingMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RollingMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RollingMemories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RollingMemories
    **/
    _count?: true | RollingMemoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RollingMemoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RollingMemorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RollingMemoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RollingMemoryMaxAggregateInputType
  }

  export type GetRollingMemoryAggregateType<T extends RollingMemoryAggregateArgs> = {
        [P in keyof T & keyof AggregateRollingMemory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRollingMemory[P]>
      : GetScalarType<T[P], AggregateRollingMemory[P]>
  }




  export type RollingMemoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RollingMemoryWhereInput
    orderBy?: RollingMemoryOrderByWithAggregationInput | RollingMemoryOrderByWithAggregationInput[]
    by: RollingMemoryScalarFieldEnum[] | RollingMemoryScalarFieldEnum
    having?: RollingMemoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RollingMemoryCountAggregateInputType | true
    _avg?: RollingMemoryAvgAggregateInputType
    _sum?: RollingMemorySumAggregateInputType
    _min?: RollingMemoryMinAggregateInputType
    _max?: RollingMemoryMaxAggregateInputType
  }

  export type RollingMemoryGroupByOutputType = {
    id: string
    timestamp: Date
    message: string
    assistantReply: string | null
    emotion: string
    intensity: number
    userId: string
    sessionId: string
    _count: RollingMemoryCountAggregateOutputType | null
    _avg: RollingMemoryAvgAggregateOutputType | null
    _sum: RollingMemorySumAggregateOutputType | null
    _min: RollingMemoryMinAggregateOutputType | null
    _max: RollingMemoryMaxAggregateOutputType | null
  }

  type GetRollingMemoryGroupByPayload<T extends RollingMemoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RollingMemoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RollingMemoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RollingMemoryGroupByOutputType[P]>
            : GetScalarType<T[P], RollingMemoryGroupByOutputType[P]>
        }
      >
    >


  export type RollingMemorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    message?: boolean
    assistantReply?: boolean
    emotion?: boolean
    intensity?: boolean
    userId?: boolean
    sessionId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rollingMemory"]>

  export type RollingMemorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    message?: boolean
    assistantReply?: boolean
    emotion?: boolean
    intensity?: boolean
    userId?: boolean
    sessionId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rollingMemory"]>

  export type RollingMemorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    message?: boolean
    assistantReply?: boolean
    emotion?: boolean
    intensity?: boolean
    userId?: boolean
    sessionId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rollingMemory"]>

  export type RollingMemorySelectScalar = {
    id?: boolean
    timestamp?: boolean
    message?: boolean
    assistantReply?: boolean
    emotion?: boolean
    intensity?: boolean
    userId?: boolean
    sessionId?: boolean
  }

  export type RollingMemoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "timestamp" | "message" | "assistantReply" | "emotion" | "intensity" | "userId" | "sessionId", ExtArgs["result"]["rollingMemory"]>
  export type RollingMemoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }
  export type RollingMemoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }
  export type RollingMemoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }

  export type $RollingMemoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RollingMemory"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      session: Prisma.$ChatSessionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      timestamp: Date
      message: string
      assistantReply: string | null
      emotion: string
      intensity: number
      userId: string
      sessionId: string
    }, ExtArgs["result"]["rollingMemory"]>
    composites: {}
  }

  type RollingMemoryGetPayload<S extends boolean | null | undefined | RollingMemoryDefaultArgs> = $Result.GetResult<Prisma.$RollingMemoryPayload, S>

  type RollingMemoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RollingMemoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RollingMemoryCountAggregateInputType | true
    }

  export interface RollingMemoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RollingMemory'], meta: { name: 'RollingMemory' } }
    /**
     * Find zero or one RollingMemory that matches the filter.
     * @param {RollingMemoryFindUniqueArgs} args - Arguments to find a RollingMemory
     * @example
     * // Get one RollingMemory
     * const rollingMemory = await prisma.rollingMemory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RollingMemoryFindUniqueArgs>(args: SelectSubset<T, RollingMemoryFindUniqueArgs<ExtArgs>>): Prisma__RollingMemoryClient<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RollingMemory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RollingMemoryFindUniqueOrThrowArgs} args - Arguments to find a RollingMemory
     * @example
     * // Get one RollingMemory
     * const rollingMemory = await prisma.rollingMemory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RollingMemoryFindUniqueOrThrowArgs>(args: SelectSubset<T, RollingMemoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RollingMemoryClient<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RollingMemory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RollingMemoryFindFirstArgs} args - Arguments to find a RollingMemory
     * @example
     * // Get one RollingMemory
     * const rollingMemory = await prisma.rollingMemory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RollingMemoryFindFirstArgs>(args?: SelectSubset<T, RollingMemoryFindFirstArgs<ExtArgs>>): Prisma__RollingMemoryClient<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RollingMemory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RollingMemoryFindFirstOrThrowArgs} args - Arguments to find a RollingMemory
     * @example
     * // Get one RollingMemory
     * const rollingMemory = await prisma.rollingMemory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RollingMemoryFindFirstOrThrowArgs>(args?: SelectSubset<T, RollingMemoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__RollingMemoryClient<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RollingMemories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RollingMemoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RollingMemories
     * const rollingMemories = await prisma.rollingMemory.findMany()
     * 
     * // Get first 10 RollingMemories
     * const rollingMemories = await prisma.rollingMemory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rollingMemoryWithIdOnly = await prisma.rollingMemory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RollingMemoryFindManyArgs>(args?: SelectSubset<T, RollingMemoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RollingMemory.
     * @param {RollingMemoryCreateArgs} args - Arguments to create a RollingMemory.
     * @example
     * // Create one RollingMemory
     * const RollingMemory = await prisma.rollingMemory.create({
     *   data: {
     *     // ... data to create a RollingMemory
     *   }
     * })
     * 
     */
    create<T extends RollingMemoryCreateArgs>(args: SelectSubset<T, RollingMemoryCreateArgs<ExtArgs>>): Prisma__RollingMemoryClient<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RollingMemories.
     * @param {RollingMemoryCreateManyArgs} args - Arguments to create many RollingMemories.
     * @example
     * // Create many RollingMemories
     * const rollingMemory = await prisma.rollingMemory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RollingMemoryCreateManyArgs>(args?: SelectSubset<T, RollingMemoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RollingMemories and returns the data saved in the database.
     * @param {RollingMemoryCreateManyAndReturnArgs} args - Arguments to create many RollingMemories.
     * @example
     * // Create many RollingMemories
     * const rollingMemory = await prisma.rollingMemory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RollingMemories and only return the `id`
     * const rollingMemoryWithIdOnly = await prisma.rollingMemory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RollingMemoryCreateManyAndReturnArgs>(args?: SelectSubset<T, RollingMemoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RollingMemory.
     * @param {RollingMemoryDeleteArgs} args - Arguments to delete one RollingMemory.
     * @example
     * // Delete one RollingMemory
     * const RollingMemory = await prisma.rollingMemory.delete({
     *   where: {
     *     // ... filter to delete one RollingMemory
     *   }
     * })
     * 
     */
    delete<T extends RollingMemoryDeleteArgs>(args: SelectSubset<T, RollingMemoryDeleteArgs<ExtArgs>>): Prisma__RollingMemoryClient<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RollingMemory.
     * @param {RollingMemoryUpdateArgs} args - Arguments to update one RollingMemory.
     * @example
     * // Update one RollingMemory
     * const rollingMemory = await prisma.rollingMemory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RollingMemoryUpdateArgs>(args: SelectSubset<T, RollingMemoryUpdateArgs<ExtArgs>>): Prisma__RollingMemoryClient<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RollingMemories.
     * @param {RollingMemoryDeleteManyArgs} args - Arguments to filter RollingMemories to delete.
     * @example
     * // Delete a few RollingMemories
     * const { count } = await prisma.rollingMemory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RollingMemoryDeleteManyArgs>(args?: SelectSubset<T, RollingMemoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RollingMemories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RollingMemoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RollingMemories
     * const rollingMemory = await prisma.rollingMemory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RollingMemoryUpdateManyArgs>(args: SelectSubset<T, RollingMemoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RollingMemories and returns the data updated in the database.
     * @param {RollingMemoryUpdateManyAndReturnArgs} args - Arguments to update many RollingMemories.
     * @example
     * // Update many RollingMemories
     * const rollingMemory = await prisma.rollingMemory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RollingMemories and only return the `id`
     * const rollingMemoryWithIdOnly = await prisma.rollingMemory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RollingMemoryUpdateManyAndReturnArgs>(args: SelectSubset<T, RollingMemoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RollingMemory.
     * @param {RollingMemoryUpsertArgs} args - Arguments to update or create a RollingMemory.
     * @example
     * // Update or create a RollingMemory
     * const rollingMemory = await prisma.rollingMemory.upsert({
     *   create: {
     *     // ... data to create a RollingMemory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RollingMemory we want to update
     *   }
     * })
     */
    upsert<T extends RollingMemoryUpsertArgs>(args: SelectSubset<T, RollingMemoryUpsertArgs<ExtArgs>>): Prisma__RollingMemoryClient<$Result.GetResult<Prisma.$RollingMemoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RollingMemories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RollingMemoryCountArgs} args - Arguments to filter RollingMemories to count.
     * @example
     * // Count the number of RollingMemories
     * const count = await prisma.rollingMemory.count({
     *   where: {
     *     // ... the filter for the RollingMemories we want to count
     *   }
     * })
    **/
    count<T extends RollingMemoryCountArgs>(
      args?: Subset<T, RollingMemoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RollingMemoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RollingMemory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RollingMemoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RollingMemoryAggregateArgs>(args: Subset<T, RollingMemoryAggregateArgs>): Prisma.PrismaPromise<GetRollingMemoryAggregateType<T>>

    /**
     * Group by RollingMemory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RollingMemoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RollingMemoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RollingMemoryGroupByArgs['orderBy'] }
        : { orderBy?: RollingMemoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RollingMemoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRollingMemoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RollingMemory model
   */
  readonly fields: RollingMemoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RollingMemory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RollingMemoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    session<T extends ChatSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ChatSessionDefaultArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RollingMemory model
   */
  interface RollingMemoryFieldRefs {
    readonly id: FieldRef<"RollingMemory", 'String'>
    readonly timestamp: FieldRef<"RollingMemory", 'DateTime'>
    readonly message: FieldRef<"RollingMemory", 'String'>
    readonly assistantReply: FieldRef<"RollingMemory", 'String'>
    readonly emotion: FieldRef<"RollingMemory", 'String'>
    readonly intensity: FieldRef<"RollingMemory", 'Int'>
    readonly userId: FieldRef<"RollingMemory", 'String'>
    readonly sessionId: FieldRef<"RollingMemory", 'String'>
  }
    

  // Custom InputTypes
  /**
   * RollingMemory findUnique
   */
  export type RollingMemoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    /**
     * Filter, which RollingMemory to fetch.
     */
    where: RollingMemoryWhereUniqueInput
  }

  /**
   * RollingMemory findUniqueOrThrow
   */
  export type RollingMemoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    /**
     * Filter, which RollingMemory to fetch.
     */
    where: RollingMemoryWhereUniqueInput
  }

  /**
   * RollingMemory findFirst
   */
  export type RollingMemoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    /**
     * Filter, which RollingMemory to fetch.
     */
    where?: RollingMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RollingMemories to fetch.
     */
    orderBy?: RollingMemoryOrderByWithRelationInput | RollingMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RollingMemories.
     */
    cursor?: RollingMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RollingMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RollingMemories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RollingMemories.
     */
    distinct?: RollingMemoryScalarFieldEnum | RollingMemoryScalarFieldEnum[]
  }

  /**
   * RollingMemory findFirstOrThrow
   */
  export type RollingMemoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    /**
     * Filter, which RollingMemory to fetch.
     */
    where?: RollingMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RollingMemories to fetch.
     */
    orderBy?: RollingMemoryOrderByWithRelationInput | RollingMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RollingMemories.
     */
    cursor?: RollingMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RollingMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RollingMemories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RollingMemories.
     */
    distinct?: RollingMemoryScalarFieldEnum | RollingMemoryScalarFieldEnum[]
  }

  /**
   * RollingMemory findMany
   */
  export type RollingMemoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    /**
     * Filter, which RollingMemories to fetch.
     */
    where?: RollingMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RollingMemories to fetch.
     */
    orderBy?: RollingMemoryOrderByWithRelationInput | RollingMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RollingMemories.
     */
    cursor?: RollingMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RollingMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RollingMemories.
     */
    skip?: number
    distinct?: RollingMemoryScalarFieldEnum | RollingMemoryScalarFieldEnum[]
  }

  /**
   * RollingMemory create
   */
  export type RollingMemoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    /**
     * The data needed to create a RollingMemory.
     */
    data: XOR<RollingMemoryCreateInput, RollingMemoryUncheckedCreateInput>
  }

  /**
   * RollingMemory createMany
   */
  export type RollingMemoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RollingMemories.
     */
    data: RollingMemoryCreateManyInput | RollingMemoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RollingMemory createManyAndReturn
   */
  export type RollingMemoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * The data used to create many RollingMemories.
     */
    data: RollingMemoryCreateManyInput | RollingMemoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RollingMemory update
   */
  export type RollingMemoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    /**
     * The data needed to update a RollingMemory.
     */
    data: XOR<RollingMemoryUpdateInput, RollingMemoryUncheckedUpdateInput>
    /**
     * Choose, which RollingMemory to update.
     */
    where: RollingMemoryWhereUniqueInput
  }

  /**
   * RollingMemory updateMany
   */
  export type RollingMemoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RollingMemories.
     */
    data: XOR<RollingMemoryUpdateManyMutationInput, RollingMemoryUncheckedUpdateManyInput>
    /**
     * Filter which RollingMemories to update
     */
    where?: RollingMemoryWhereInput
    /**
     * Limit how many RollingMemories to update.
     */
    limit?: number
  }

  /**
   * RollingMemory updateManyAndReturn
   */
  export type RollingMemoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * The data used to update RollingMemories.
     */
    data: XOR<RollingMemoryUpdateManyMutationInput, RollingMemoryUncheckedUpdateManyInput>
    /**
     * Filter which RollingMemories to update
     */
    where?: RollingMemoryWhereInput
    /**
     * Limit how many RollingMemories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RollingMemory upsert
   */
  export type RollingMemoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    /**
     * The filter to search for the RollingMemory to update in case it exists.
     */
    where: RollingMemoryWhereUniqueInput
    /**
     * In case the RollingMemory found by the `where` argument doesn't exist, create a new RollingMemory with this data.
     */
    create: XOR<RollingMemoryCreateInput, RollingMemoryUncheckedCreateInput>
    /**
     * In case the RollingMemory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RollingMemoryUpdateInput, RollingMemoryUncheckedUpdateInput>
  }

  /**
   * RollingMemory delete
   */
  export type RollingMemoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
    /**
     * Filter which RollingMemory to delete.
     */
    where: RollingMemoryWhereUniqueInput
  }

  /**
   * RollingMemory deleteMany
   */
  export type RollingMemoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RollingMemories to delete
     */
    where?: RollingMemoryWhereInput
    /**
     * Limit how many RollingMemories to delete.
     */
    limit?: number
  }

  /**
   * RollingMemory without action
   */
  export type RollingMemoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RollingMemory
     */
    select?: RollingMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RollingMemory
     */
    omit?: RollingMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RollingMemoryInclude<ExtArgs> | null
  }


  /**
   * Model LookupMemory
   */

  export type AggregateLookupMemory = {
    _count: LookupMemoryCountAggregateOutputType | null
    _avg: LookupMemoryAvgAggregateOutputType | null
    _sum: LookupMemorySumAggregateOutputType | null
    _min: LookupMemoryMinAggregateOutputType | null
    _max: LookupMemoryMaxAggregateOutputType | null
  }

  export type LookupMemoryAvgAggregateOutputType = {
    intensity: number | null
  }

  export type LookupMemorySumAggregateOutputType = {
    intensity: number | null
  }

  export type LookupMemoryMinAggregateOutputType = {
    id: string | null
    userId: string | null
    sessionId: string | null
    startTime: Date | null
    endTime: Date | null
    summary: string | null
    emotion: string | null
    intensity: number | null
  }

  export type LookupMemoryMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    sessionId: string | null
    startTime: Date | null
    endTime: Date | null
    summary: string | null
    emotion: string | null
    intensity: number | null
  }

  export type LookupMemoryCountAggregateOutputType = {
    id: number
    userId: number
    sessionId: number
    startTime: number
    endTime: number
    summary: number
    emotion: number
    intensity: number
    _all: number
  }


  export type LookupMemoryAvgAggregateInputType = {
    intensity?: true
  }

  export type LookupMemorySumAggregateInputType = {
    intensity?: true
  }

  export type LookupMemoryMinAggregateInputType = {
    id?: true
    userId?: true
    sessionId?: true
    startTime?: true
    endTime?: true
    summary?: true
    emotion?: true
    intensity?: true
  }

  export type LookupMemoryMaxAggregateInputType = {
    id?: true
    userId?: true
    sessionId?: true
    startTime?: true
    endTime?: true
    summary?: true
    emotion?: true
    intensity?: true
  }

  export type LookupMemoryCountAggregateInputType = {
    id?: true
    userId?: true
    sessionId?: true
    startTime?: true
    endTime?: true
    summary?: true
    emotion?: true
    intensity?: true
    _all?: true
  }

  export type LookupMemoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LookupMemory to aggregate.
     */
    where?: LookupMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LookupMemories to fetch.
     */
    orderBy?: LookupMemoryOrderByWithRelationInput | LookupMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LookupMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LookupMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LookupMemories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LookupMemories
    **/
    _count?: true | LookupMemoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LookupMemoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LookupMemorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LookupMemoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LookupMemoryMaxAggregateInputType
  }

  export type GetLookupMemoryAggregateType<T extends LookupMemoryAggregateArgs> = {
        [P in keyof T & keyof AggregateLookupMemory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLookupMemory[P]>
      : GetScalarType<T[P], AggregateLookupMemory[P]>
  }




  export type LookupMemoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LookupMemoryWhereInput
    orderBy?: LookupMemoryOrderByWithAggregationInput | LookupMemoryOrderByWithAggregationInput[]
    by: LookupMemoryScalarFieldEnum[] | LookupMemoryScalarFieldEnum
    having?: LookupMemoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LookupMemoryCountAggregateInputType | true
    _avg?: LookupMemoryAvgAggregateInputType
    _sum?: LookupMemorySumAggregateInputType
    _min?: LookupMemoryMinAggregateInputType
    _max?: LookupMemoryMaxAggregateInputType
  }

  export type LookupMemoryGroupByOutputType = {
    id: string
    userId: string
    sessionId: string
    startTime: Date
    endTime: Date
    summary: string
    emotion: string
    intensity: number
    _count: LookupMemoryCountAggregateOutputType | null
    _avg: LookupMemoryAvgAggregateOutputType | null
    _sum: LookupMemorySumAggregateOutputType | null
    _min: LookupMemoryMinAggregateOutputType | null
    _max: LookupMemoryMaxAggregateOutputType | null
  }

  type GetLookupMemoryGroupByPayload<T extends LookupMemoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LookupMemoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LookupMemoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LookupMemoryGroupByOutputType[P]>
            : GetScalarType<T[P], LookupMemoryGroupByOutputType[P]>
        }
      >
    >


  export type LookupMemorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    sessionId?: boolean
    startTime?: boolean
    endTime?: boolean
    summary?: boolean
    emotion?: boolean
    intensity?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["lookupMemory"]>

  export type LookupMemorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    sessionId?: boolean
    startTime?: boolean
    endTime?: boolean
    summary?: boolean
    emotion?: boolean
    intensity?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["lookupMemory"]>

  export type LookupMemorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    sessionId?: boolean
    startTime?: boolean
    endTime?: boolean
    summary?: boolean
    emotion?: boolean
    intensity?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["lookupMemory"]>

  export type LookupMemorySelectScalar = {
    id?: boolean
    userId?: boolean
    sessionId?: boolean
    startTime?: boolean
    endTime?: boolean
    summary?: boolean
    emotion?: boolean
    intensity?: boolean
  }

  export type LookupMemoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "sessionId" | "startTime" | "endTime" | "summary" | "emotion" | "intensity", ExtArgs["result"]["lookupMemory"]>
  export type LookupMemoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }
  export type LookupMemoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }
  export type LookupMemoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    session?: boolean | ChatSessionDefaultArgs<ExtArgs>
  }

  export type $LookupMemoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LookupMemory"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      session: Prisma.$ChatSessionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      sessionId: string
      startTime: Date
      endTime: Date
      summary: string
      emotion: string
      intensity: number
    }, ExtArgs["result"]["lookupMemory"]>
    composites: {}
  }

  type LookupMemoryGetPayload<S extends boolean | null | undefined | LookupMemoryDefaultArgs> = $Result.GetResult<Prisma.$LookupMemoryPayload, S>

  type LookupMemoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LookupMemoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LookupMemoryCountAggregateInputType | true
    }

  export interface LookupMemoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LookupMemory'], meta: { name: 'LookupMemory' } }
    /**
     * Find zero or one LookupMemory that matches the filter.
     * @param {LookupMemoryFindUniqueArgs} args - Arguments to find a LookupMemory
     * @example
     * // Get one LookupMemory
     * const lookupMemory = await prisma.lookupMemory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LookupMemoryFindUniqueArgs>(args: SelectSubset<T, LookupMemoryFindUniqueArgs<ExtArgs>>): Prisma__LookupMemoryClient<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LookupMemory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LookupMemoryFindUniqueOrThrowArgs} args - Arguments to find a LookupMemory
     * @example
     * // Get one LookupMemory
     * const lookupMemory = await prisma.lookupMemory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LookupMemoryFindUniqueOrThrowArgs>(args: SelectSubset<T, LookupMemoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LookupMemoryClient<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LookupMemory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LookupMemoryFindFirstArgs} args - Arguments to find a LookupMemory
     * @example
     * // Get one LookupMemory
     * const lookupMemory = await prisma.lookupMemory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LookupMemoryFindFirstArgs>(args?: SelectSubset<T, LookupMemoryFindFirstArgs<ExtArgs>>): Prisma__LookupMemoryClient<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LookupMemory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LookupMemoryFindFirstOrThrowArgs} args - Arguments to find a LookupMemory
     * @example
     * // Get one LookupMemory
     * const lookupMemory = await prisma.lookupMemory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LookupMemoryFindFirstOrThrowArgs>(args?: SelectSubset<T, LookupMemoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__LookupMemoryClient<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LookupMemories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LookupMemoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LookupMemories
     * const lookupMemories = await prisma.lookupMemory.findMany()
     * 
     * // Get first 10 LookupMemories
     * const lookupMemories = await prisma.lookupMemory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const lookupMemoryWithIdOnly = await prisma.lookupMemory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LookupMemoryFindManyArgs>(args?: SelectSubset<T, LookupMemoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LookupMemory.
     * @param {LookupMemoryCreateArgs} args - Arguments to create a LookupMemory.
     * @example
     * // Create one LookupMemory
     * const LookupMemory = await prisma.lookupMemory.create({
     *   data: {
     *     // ... data to create a LookupMemory
     *   }
     * })
     * 
     */
    create<T extends LookupMemoryCreateArgs>(args: SelectSubset<T, LookupMemoryCreateArgs<ExtArgs>>): Prisma__LookupMemoryClient<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LookupMemories.
     * @param {LookupMemoryCreateManyArgs} args - Arguments to create many LookupMemories.
     * @example
     * // Create many LookupMemories
     * const lookupMemory = await prisma.lookupMemory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LookupMemoryCreateManyArgs>(args?: SelectSubset<T, LookupMemoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LookupMemories and returns the data saved in the database.
     * @param {LookupMemoryCreateManyAndReturnArgs} args - Arguments to create many LookupMemories.
     * @example
     * // Create many LookupMemories
     * const lookupMemory = await prisma.lookupMemory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LookupMemories and only return the `id`
     * const lookupMemoryWithIdOnly = await prisma.lookupMemory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LookupMemoryCreateManyAndReturnArgs>(args?: SelectSubset<T, LookupMemoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LookupMemory.
     * @param {LookupMemoryDeleteArgs} args - Arguments to delete one LookupMemory.
     * @example
     * // Delete one LookupMemory
     * const LookupMemory = await prisma.lookupMemory.delete({
     *   where: {
     *     // ... filter to delete one LookupMemory
     *   }
     * })
     * 
     */
    delete<T extends LookupMemoryDeleteArgs>(args: SelectSubset<T, LookupMemoryDeleteArgs<ExtArgs>>): Prisma__LookupMemoryClient<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LookupMemory.
     * @param {LookupMemoryUpdateArgs} args - Arguments to update one LookupMemory.
     * @example
     * // Update one LookupMemory
     * const lookupMemory = await prisma.lookupMemory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LookupMemoryUpdateArgs>(args: SelectSubset<T, LookupMemoryUpdateArgs<ExtArgs>>): Prisma__LookupMemoryClient<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LookupMemories.
     * @param {LookupMemoryDeleteManyArgs} args - Arguments to filter LookupMemories to delete.
     * @example
     * // Delete a few LookupMemories
     * const { count } = await prisma.lookupMemory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LookupMemoryDeleteManyArgs>(args?: SelectSubset<T, LookupMemoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LookupMemories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LookupMemoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LookupMemories
     * const lookupMemory = await prisma.lookupMemory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LookupMemoryUpdateManyArgs>(args: SelectSubset<T, LookupMemoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LookupMemories and returns the data updated in the database.
     * @param {LookupMemoryUpdateManyAndReturnArgs} args - Arguments to update many LookupMemories.
     * @example
     * // Update many LookupMemories
     * const lookupMemory = await prisma.lookupMemory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LookupMemories and only return the `id`
     * const lookupMemoryWithIdOnly = await prisma.lookupMemory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LookupMemoryUpdateManyAndReturnArgs>(args: SelectSubset<T, LookupMemoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LookupMemory.
     * @param {LookupMemoryUpsertArgs} args - Arguments to update or create a LookupMemory.
     * @example
     * // Update or create a LookupMemory
     * const lookupMemory = await prisma.lookupMemory.upsert({
     *   create: {
     *     // ... data to create a LookupMemory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LookupMemory we want to update
     *   }
     * })
     */
    upsert<T extends LookupMemoryUpsertArgs>(args: SelectSubset<T, LookupMemoryUpsertArgs<ExtArgs>>): Prisma__LookupMemoryClient<$Result.GetResult<Prisma.$LookupMemoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LookupMemories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LookupMemoryCountArgs} args - Arguments to filter LookupMemories to count.
     * @example
     * // Count the number of LookupMemories
     * const count = await prisma.lookupMemory.count({
     *   where: {
     *     // ... the filter for the LookupMemories we want to count
     *   }
     * })
    **/
    count<T extends LookupMemoryCountArgs>(
      args?: Subset<T, LookupMemoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LookupMemoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LookupMemory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LookupMemoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LookupMemoryAggregateArgs>(args: Subset<T, LookupMemoryAggregateArgs>): Prisma.PrismaPromise<GetLookupMemoryAggregateType<T>>

    /**
     * Group by LookupMemory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LookupMemoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LookupMemoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LookupMemoryGroupByArgs['orderBy'] }
        : { orderBy?: LookupMemoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LookupMemoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLookupMemoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LookupMemory model
   */
  readonly fields: LookupMemoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LookupMemory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LookupMemoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    session<T extends ChatSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ChatSessionDefaultArgs<ExtArgs>>): Prisma__ChatSessionClient<$Result.GetResult<Prisma.$ChatSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LookupMemory model
   */
  interface LookupMemoryFieldRefs {
    readonly id: FieldRef<"LookupMemory", 'String'>
    readonly userId: FieldRef<"LookupMemory", 'String'>
    readonly sessionId: FieldRef<"LookupMemory", 'String'>
    readonly startTime: FieldRef<"LookupMemory", 'DateTime'>
    readonly endTime: FieldRef<"LookupMemory", 'DateTime'>
    readonly summary: FieldRef<"LookupMemory", 'String'>
    readonly emotion: FieldRef<"LookupMemory", 'String'>
    readonly intensity: FieldRef<"LookupMemory", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * LookupMemory findUnique
   */
  export type LookupMemoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LookupMemory to fetch.
     */
    where: LookupMemoryWhereUniqueInput
  }

  /**
   * LookupMemory findUniqueOrThrow
   */
  export type LookupMemoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LookupMemory to fetch.
     */
    where: LookupMemoryWhereUniqueInput
  }

  /**
   * LookupMemory findFirst
   */
  export type LookupMemoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LookupMemory to fetch.
     */
    where?: LookupMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LookupMemories to fetch.
     */
    orderBy?: LookupMemoryOrderByWithRelationInput | LookupMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LookupMemories.
     */
    cursor?: LookupMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LookupMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LookupMemories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LookupMemories.
     */
    distinct?: LookupMemoryScalarFieldEnum | LookupMemoryScalarFieldEnum[]
  }

  /**
   * LookupMemory findFirstOrThrow
   */
  export type LookupMemoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LookupMemory to fetch.
     */
    where?: LookupMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LookupMemories to fetch.
     */
    orderBy?: LookupMemoryOrderByWithRelationInput | LookupMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LookupMemories.
     */
    cursor?: LookupMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LookupMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LookupMemories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LookupMemories.
     */
    distinct?: LookupMemoryScalarFieldEnum | LookupMemoryScalarFieldEnum[]
  }

  /**
   * LookupMemory findMany
   */
  export type LookupMemoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LookupMemories to fetch.
     */
    where?: LookupMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LookupMemories to fetch.
     */
    orderBy?: LookupMemoryOrderByWithRelationInput | LookupMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LookupMemories.
     */
    cursor?: LookupMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LookupMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LookupMemories.
     */
    skip?: number
    distinct?: LookupMemoryScalarFieldEnum | LookupMemoryScalarFieldEnum[]
  }

  /**
   * LookupMemory create
   */
  export type LookupMemoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    /**
     * The data needed to create a LookupMemory.
     */
    data: XOR<LookupMemoryCreateInput, LookupMemoryUncheckedCreateInput>
  }

  /**
   * LookupMemory createMany
   */
  export type LookupMemoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LookupMemories.
     */
    data: LookupMemoryCreateManyInput | LookupMemoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LookupMemory createManyAndReturn
   */
  export type LookupMemoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * The data used to create many LookupMemories.
     */
    data: LookupMemoryCreateManyInput | LookupMemoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LookupMemory update
   */
  export type LookupMemoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    /**
     * The data needed to update a LookupMemory.
     */
    data: XOR<LookupMemoryUpdateInput, LookupMemoryUncheckedUpdateInput>
    /**
     * Choose, which LookupMemory to update.
     */
    where: LookupMemoryWhereUniqueInput
  }

  /**
   * LookupMemory updateMany
   */
  export type LookupMemoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LookupMemories.
     */
    data: XOR<LookupMemoryUpdateManyMutationInput, LookupMemoryUncheckedUpdateManyInput>
    /**
     * Filter which LookupMemories to update
     */
    where?: LookupMemoryWhereInput
    /**
     * Limit how many LookupMemories to update.
     */
    limit?: number
  }

  /**
   * LookupMemory updateManyAndReturn
   */
  export type LookupMemoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * The data used to update LookupMemories.
     */
    data: XOR<LookupMemoryUpdateManyMutationInput, LookupMemoryUncheckedUpdateManyInput>
    /**
     * Filter which LookupMemories to update
     */
    where?: LookupMemoryWhereInput
    /**
     * Limit how many LookupMemories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LookupMemory upsert
   */
  export type LookupMemoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    /**
     * The filter to search for the LookupMemory to update in case it exists.
     */
    where: LookupMemoryWhereUniqueInput
    /**
     * In case the LookupMemory found by the `where` argument doesn't exist, create a new LookupMemory with this data.
     */
    create: XOR<LookupMemoryCreateInput, LookupMemoryUncheckedCreateInput>
    /**
     * In case the LookupMemory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LookupMemoryUpdateInput, LookupMemoryUncheckedUpdateInput>
  }

  /**
   * LookupMemory delete
   */
  export type LookupMemoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
    /**
     * Filter which LookupMemory to delete.
     */
    where: LookupMemoryWhereUniqueInput
  }

  /**
   * LookupMemory deleteMany
   */
  export type LookupMemoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LookupMemories to delete
     */
    where?: LookupMemoryWhereInput
    /**
     * Limit how many LookupMemories to delete.
     */
    limit?: number
  }

  /**
   * LookupMemory without action
   */
  export type LookupMemoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LookupMemory
     */
    select?: LookupMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LookupMemory
     */
    omit?: LookupMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LookupMemoryInclude<ExtArgs> | null
  }


  /**
   * Model LedgerMemory
   */

  export type AggregateLedgerMemory = {
    _count: LedgerMemoryCountAggregateOutputType | null
    _avg: LedgerMemoryAvgAggregateOutputType | null
    _sum: LedgerMemorySumAggregateOutputType | null
    _min: LedgerMemoryMinAggregateOutputType | null
    _max: LedgerMemoryMaxAggregateOutputType | null
  }

  export type LedgerMemoryAvgAggregateOutputType = {
    trendSequence: number | null
  }

  export type LedgerMemorySumAggregateOutputType = {
    trendSequence: number[]
  }

  export type LedgerMemoryMinAggregateOutputType = {
    id: string | null
    userId: string | null
    lastLookupAt: Date | null
    updatedAt: Date | null
  }

  export type LedgerMemoryMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    lastLookupAt: Date | null
    updatedAt: Date | null
  }

  export type LedgerMemoryCountAggregateOutputType = {
    id: number
    userId: number
    lastLookupAt: number
    emotions: number
    trendSequence: number
    updatedAt: number
    _all: number
  }


  export type LedgerMemoryAvgAggregateInputType = {
    trendSequence?: true
  }

  export type LedgerMemorySumAggregateInputType = {
    trendSequence?: true
  }

  export type LedgerMemoryMinAggregateInputType = {
    id?: true
    userId?: true
    lastLookupAt?: true
    updatedAt?: true
  }

  export type LedgerMemoryMaxAggregateInputType = {
    id?: true
    userId?: true
    lastLookupAt?: true
    updatedAt?: true
  }

  export type LedgerMemoryCountAggregateInputType = {
    id?: true
    userId?: true
    lastLookupAt?: true
    emotions?: true
    trendSequence?: true
    updatedAt?: true
    _all?: true
  }

  export type LedgerMemoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LedgerMemory to aggregate.
     */
    where?: LedgerMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LedgerMemories to fetch.
     */
    orderBy?: LedgerMemoryOrderByWithRelationInput | LedgerMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LedgerMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LedgerMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LedgerMemories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LedgerMemories
    **/
    _count?: true | LedgerMemoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LedgerMemoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LedgerMemorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LedgerMemoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LedgerMemoryMaxAggregateInputType
  }

  export type GetLedgerMemoryAggregateType<T extends LedgerMemoryAggregateArgs> = {
        [P in keyof T & keyof AggregateLedgerMemory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLedgerMemory[P]>
      : GetScalarType<T[P], AggregateLedgerMemory[P]>
  }




  export type LedgerMemoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LedgerMemoryWhereInput
    orderBy?: LedgerMemoryOrderByWithAggregationInput | LedgerMemoryOrderByWithAggregationInput[]
    by: LedgerMemoryScalarFieldEnum[] | LedgerMemoryScalarFieldEnum
    having?: LedgerMemoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LedgerMemoryCountAggregateInputType | true
    _avg?: LedgerMemoryAvgAggregateInputType
    _sum?: LedgerMemorySumAggregateInputType
    _min?: LedgerMemoryMinAggregateInputType
    _max?: LedgerMemoryMaxAggregateInputType
  }

  export type LedgerMemoryGroupByOutputType = {
    id: string
    userId: string
    lastLookupAt: Date
    emotions: string[]
    trendSequence: number[]
    updatedAt: Date
    _count: LedgerMemoryCountAggregateOutputType | null
    _avg: LedgerMemoryAvgAggregateOutputType | null
    _sum: LedgerMemorySumAggregateOutputType | null
    _min: LedgerMemoryMinAggregateOutputType | null
    _max: LedgerMemoryMaxAggregateOutputType | null
  }

  type GetLedgerMemoryGroupByPayload<T extends LedgerMemoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LedgerMemoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LedgerMemoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LedgerMemoryGroupByOutputType[P]>
            : GetScalarType<T[P], LedgerMemoryGroupByOutputType[P]>
        }
      >
    >


  export type LedgerMemorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    lastLookupAt?: boolean
    emotions?: boolean
    trendSequence?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ledgerMemory"]>

  export type LedgerMemorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    lastLookupAt?: boolean
    emotions?: boolean
    trendSequence?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ledgerMemory"]>

  export type LedgerMemorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    lastLookupAt?: boolean
    emotions?: boolean
    trendSequence?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ledgerMemory"]>

  export type LedgerMemorySelectScalar = {
    id?: boolean
    userId?: boolean
    lastLookupAt?: boolean
    emotions?: boolean
    trendSequence?: boolean
    updatedAt?: boolean
  }

  export type LedgerMemoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "lastLookupAt" | "emotions" | "trendSequence" | "updatedAt", ExtArgs["result"]["ledgerMemory"]>
  export type LedgerMemoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type LedgerMemoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type LedgerMemoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $LedgerMemoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LedgerMemory"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      lastLookupAt: Date
      emotions: string[]
      trendSequence: number[]
      updatedAt: Date
    }, ExtArgs["result"]["ledgerMemory"]>
    composites: {}
  }

  type LedgerMemoryGetPayload<S extends boolean | null | undefined | LedgerMemoryDefaultArgs> = $Result.GetResult<Prisma.$LedgerMemoryPayload, S>

  type LedgerMemoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LedgerMemoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LedgerMemoryCountAggregateInputType | true
    }

  export interface LedgerMemoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LedgerMemory'], meta: { name: 'LedgerMemory' } }
    /**
     * Find zero or one LedgerMemory that matches the filter.
     * @param {LedgerMemoryFindUniqueArgs} args - Arguments to find a LedgerMemory
     * @example
     * // Get one LedgerMemory
     * const ledgerMemory = await prisma.ledgerMemory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LedgerMemoryFindUniqueArgs>(args: SelectSubset<T, LedgerMemoryFindUniqueArgs<ExtArgs>>): Prisma__LedgerMemoryClient<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LedgerMemory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LedgerMemoryFindUniqueOrThrowArgs} args - Arguments to find a LedgerMemory
     * @example
     * // Get one LedgerMemory
     * const ledgerMemory = await prisma.ledgerMemory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LedgerMemoryFindUniqueOrThrowArgs>(args: SelectSubset<T, LedgerMemoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LedgerMemoryClient<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LedgerMemory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LedgerMemoryFindFirstArgs} args - Arguments to find a LedgerMemory
     * @example
     * // Get one LedgerMemory
     * const ledgerMemory = await prisma.ledgerMemory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LedgerMemoryFindFirstArgs>(args?: SelectSubset<T, LedgerMemoryFindFirstArgs<ExtArgs>>): Prisma__LedgerMemoryClient<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LedgerMemory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LedgerMemoryFindFirstOrThrowArgs} args - Arguments to find a LedgerMemory
     * @example
     * // Get one LedgerMemory
     * const ledgerMemory = await prisma.ledgerMemory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LedgerMemoryFindFirstOrThrowArgs>(args?: SelectSubset<T, LedgerMemoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__LedgerMemoryClient<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LedgerMemories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LedgerMemoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LedgerMemories
     * const ledgerMemories = await prisma.ledgerMemory.findMany()
     * 
     * // Get first 10 LedgerMemories
     * const ledgerMemories = await prisma.ledgerMemory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ledgerMemoryWithIdOnly = await prisma.ledgerMemory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LedgerMemoryFindManyArgs>(args?: SelectSubset<T, LedgerMemoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LedgerMemory.
     * @param {LedgerMemoryCreateArgs} args - Arguments to create a LedgerMemory.
     * @example
     * // Create one LedgerMemory
     * const LedgerMemory = await prisma.ledgerMemory.create({
     *   data: {
     *     // ... data to create a LedgerMemory
     *   }
     * })
     * 
     */
    create<T extends LedgerMemoryCreateArgs>(args: SelectSubset<T, LedgerMemoryCreateArgs<ExtArgs>>): Prisma__LedgerMemoryClient<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LedgerMemories.
     * @param {LedgerMemoryCreateManyArgs} args - Arguments to create many LedgerMemories.
     * @example
     * // Create many LedgerMemories
     * const ledgerMemory = await prisma.ledgerMemory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LedgerMemoryCreateManyArgs>(args?: SelectSubset<T, LedgerMemoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LedgerMemories and returns the data saved in the database.
     * @param {LedgerMemoryCreateManyAndReturnArgs} args - Arguments to create many LedgerMemories.
     * @example
     * // Create many LedgerMemories
     * const ledgerMemory = await prisma.ledgerMemory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LedgerMemories and only return the `id`
     * const ledgerMemoryWithIdOnly = await prisma.ledgerMemory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LedgerMemoryCreateManyAndReturnArgs>(args?: SelectSubset<T, LedgerMemoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LedgerMemory.
     * @param {LedgerMemoryDeleteArgs} args - Arguments to delete one LedgerMemory.
     * @example
     * // Delete one LedgerMemory
     * const LedgerMemory = await prisma.ledgerMemory.delete({
     *   where: {
     *     // ... filter to delete one LedgerMemory
     *   }
     * })
     * 
     */
    delete<T extends LedgerMemoryDeleteArgs>(args: SelectSubset<T, LedgerMemoryDeleteArgs<ExtArgs>>): Prisma__LedgerMemoryClient<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LedgerMemory.
     * @param {LedgerMemoryUpdateArgs} args - Arguments to update one LedgerMemory.
     * @example
     * // Update one LedgerMemory
     * const ledgerMemory = await prisma.ledgerMemory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LedgerMemoryUpdateArgs>(args: SelectSubset<T, LedgerMemoryUpdateArgs<ExtArgs>>): Prisma__LedgerMemoryClient<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LedgerMemories.
     * @param {LedgerMemoryDeleteManyArgs} args - Arguments to filter LedgerMemories to delete.
     * @example
     * // Delete a few LedgerMemories
     * const { count } = await prisma.ledgerMemory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LedgerMemoryDeleteManyArgs>(args?: SelectSubset<T, LedgerMemoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LedgerMemories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LedgerMemoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LedgerMemories
     * const ledgerMemory = await prisma.ledgerMemory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LedgerMemoryUpdateManyArgs>(args: SelectSubset<T, LedgerMemoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LedgerMemories and returns the data updated in the database.
     * @param {LedgerMemoryUpdateManyAndReturnArgs} args - Arguments to update many LedgerMemories.
     * @example
     * // Update many LedgerMemories
     * const ledgerMemory = await prisma.ledgerMemory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LedgerMemories and only return the `id`
     * const ledgerMemoryWithIdOnly = await prisma.ledgerMemory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LedgerMemoryUpdateManyAndReturnArgs>(args: SelectSubset<T, LedgerMemoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LedgerMemory.
     * @param {LedgerMemoryUpsertArgs} args - Arguments to update or create a LedgerMemory.
     * @example
     * // Update or create a LedgerMemory
     * const ledgerMemory = await prisma.ledgerMemory.upsert({
     *   create: {
     *     // ... data to create a LedgerMemory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LedgerMemory we want to update
     *   }
     * })
     */
    upsert<T extends LedgerMemoryUpsertArgs>(args: SelectSubset<T, LedgerMemoryUpsertArgs<ExtArgs>>): Prisma__LedgerMemoryClient<$Result.GetResult<Prisma.$LedgerMemoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LedgerMemories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LedgerMemoryCountArgs} args - Arguments to filter LedgerMemories to count.
     * @example
     * // Count the number of LedgerMemories
     * const count = await prisma.ledgerMemory.count({
     *   where: {
     *     // ... the filter for the LedgerMemories we want to count
     *   }
     * })
    **/
    count<T extends LedgerMemoryCountArgs>(
      args?: Subset<T, LedgerMemoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LedgerMemoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LedgerMemory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LedgerMemoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LedgerMemoryAggregateArgs>(args: Subset<T, LedgerMemoryAggregateArgs>): Prisma.PrismaPromise<GetLedgerMemoryAggregateType<T>>

    /**
     * Group by LedgerMemory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LedgerMemoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LedgerMemoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LedgerMemoryGroupByArgs['orderBy'] }
        : { orderBy?: LedgerMemoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LedgerMemoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLedgerMemoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LedgerMemory model
   */
  readonly fields: LedgerMemoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LedgerMemory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LedgerMemoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LedgerMemory model
   */
  interface LedgerMemoryFieldRefs {
    readonly id: FieldRef<"LedgerMemory", 'String'>
    readonly userId: FieldRef<"LedgerMemory", 'String'>
    readonly lastLookupAt: FieldRef<"LedgerMemory", 'DateTime'>
    readonly emotions: FieldRef<"LedgerMemory", 'String[]'>
    readonly trendSequence: FieldRef<"LedgerMemory", 'Float[]'>
    readonly updatedAt: FieldRef<"LedgerMemory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LedgerMemory findUnique
   */
  export type LedgerMemoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LedgerMemory to fetch.
     */
    where: LedgerMemoryWhereUniqueInput
  }

  /**
   * LedgerMemory findUniqueOrThrow
   */
  export type LedgerMemoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LedgerMemory to fetch.
     */
    where: LedgerMemoryWhereUniqueInput
  }

  /**
   * LedgerMemory findFirst
   */
  export type LedgerMemoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LedgerMemory to fetch.
     */
    where?: LedgerMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LedgerMemories to fetch.
     */
    orderBy?: LedgerMemoryOrderByWithRelationInput | LedgerMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LedgerMemories.
     */
    cursor?: LedgerMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LedgerMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LedgerMemories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LedgerMemories.
     */
    distinct?: LedgerMemoryScalarFieldEnum | LedgerMemoryScalarFieldEnum[]
  }

  /**
   * LedgerMemory findFirstOrThrow
   */
  export type LedgerMemoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LedgerMemory to fetch.
     */
    where?: LedgerMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LedgerMemories to fetch.
     */
    orderBy?: LedgerMemoryOrderByWithRelationInput | LedgerMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LedgerMemories.
     */
    cursor?: LedgerMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LedgerMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LedgerMemories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LedgerMemories.
     */
    distinct?: LedgerMemoryScalarFieldEnum | LedgerMemoryScalarFieldEnum[]
  }

  /**
   * LedgerMemory findMany
   */
  export type LedgerMemoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    /**
     * Filter, which LedgerMemories to fetch.
     */
    where?: LedgerMemoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LedgerMemories to fetch.
     */
    orderBy?: LedgerMemoryOrderByWithRelationInput | LedgerMemoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LedgerMemories.
     */
    cursor?: LedgerMemoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LedgerMemories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LedgerMemories.
     */
    skip?: number
    distinct?: LedgerMemoryScalarFieldEnum | LedgerMemoryScalarFieldEnum[]
  }

  /**
   * LedgerMemory create
   */
  export type LedgerMemoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    /**
     * The data needed to create a LedgerMemory.
     */
    data: XOR<LedgerMemoryCreateInput, LedgerMemoryUncheckedCreateInput>
  }

  /**
   * LedgerMemory createMany
   */
  export type LedgerMemoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LedgerMemories.
     */
    data: LedgerMemoryCreateManyInput | LedgerMemoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LedgerMemory createManyAndReturn
   */
  export type LedgerMemoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * The data used to create many LedgerMemories.
     */
    data: LedgerMemoryCreateManyInput | LedgerMemoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LedgerMemory update
   */
  export type LedgerMemoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    /**
     * The data needed to update a LedgerMemory.
     */
    data: XOR<LedgerMemoryUpdateInput, LedgerMemoryUncheckedUpdateInput>
    /**
     * Choose, which LedgerMemory to update.
     */
    where: LedgerMemoryWhereUniqueInput
  }

  /**
   * LedgerMemory updateMany
   */
  export type LedgerMemoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LedgerMemories.
     */
    data: XOR<LedgerMemoryUpdateManyMutationInput, LedgerMemoryUncheckedUpdateManyInput>
    /**
     * Filter which LedgerMemories to update
     */
    where?: LedgerMemoryWhereInput
    /**
     * Limit how many LedgerMemories to update.
     */
    limit?: number
  }

  /**
   * LedgerMemory updateManyAndReturn
   */
  export type LedgerMemoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * The data used to update LedgerMemories.
     */
    data: XOR<LedgerMemoryUpdateManyMutationInput, LedgerMemoryUncheckedUpdateManyInput>
    /**
     * Filter which LedgerMemories to update
     */
    where?: LedgerMemoryWhereInput
    /**
     * Limit how many LedgerMemories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LedgerMemory upsert
   */
  export type LedgerMemoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    /**
     * The filter to search for the LedgerMemory to update in case it exists.
     */
    where: LedgerMemoryWhereUniqueInput
    /**
     * In case the LedgerMemory found by the `where` argument doesn't exist, create a new LedgerMemory with this data.
     */
    create: XOR<LedgerMemoryCreateInput, LedgerMemoryUncheckedCreateInput>
    /**
     * In case the LedgerMemory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LedgerMemoryUpdateInput, LedgerMemoryUncheckedUpdateInput>
  }

  /**
   * LedgerMemory delete
   */
  export type LedgerMemoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
    /**
     * Filter which LedgerMemory to delete.
     */
    where: LedgerMemoryWhereUniqueInput
  }

  /**
   * LedgerMemory deleteMany
   */
  export type LedgerMemoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LedgerMemories to delete
     */
    where?: LedgerMemoryWhereInput
    /**
     * Limit how many LedgerMemories to delete.
     */
    limit?: number
  }

  /**
   * LedgerMemory without action
   */
  export type LedgerMemoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LedgerMemory
     */
    select?: LedgerMemorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the LedgerMemory
     */
    omit?: LedgerMemoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LedgerMemoryInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    createdAt: 'createdAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ChatSessionScalarFieldEnum: {
    id: 'id',
    title: 'title',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    userId: 'userId'
  };

  export type ChatSessionScalarFieldEnum = (typeof ChatSessionScalarFieldEnum)[keyof typeof ChatSessionScalarFieldEnum]


  export const RollingMemoryScalarFieldEnum: {
    id: 'id',
    timestamp: 'timestamp',
    message: 'message',
    assistantReply: 'assistantReply',
    emotion: 'emotion',
    intensity: 'intensity',
    userId: 'userId',
    sessionId: 'sessionId'
  };

  export type RollingMemoryScalarFieldEnum = (typeof RollingMemoryScalarFieldEnum)[keyof typeof RollingMemoryScalarFieldEnum]


  export const LookupMemoryScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    sessionId: 'sessionId',
    startTime: 'startTime',
    endTime: 'endTime',
    summary: 'summary',
    emotion: 'emotion',
    intensity: 'intensity'
  };

  export type LookupMemoryScalarFieldEnum = (typeof LookupMemoryScalarFieldEnum)[keyof typeof LookupMemoryScalarFieldEnum]


  export const LedgerMemoryScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    lastLookupAt: 'lastLookupAt',
    emotions: 'emotions',
    trendSequence: 'trendSequence',
    updatedAt: 'updatedAt'
  };

  export type LedgerMemoryScalarFieldEnum = (typeof LedgerMemoryScalarFieldEnum)[keyof typeof LedgerMemoryScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    chatSessions?: ChatSessionListRelationFilter
    rollingMemories?: RollingMemoryListRelationFilter
    lookupMemories?: LookupMemoryListRelationFilter
    ledger?: XOR<LedgerMemoryNullableScalarRelationFilter, LedgerMemoryWhereInput> | null
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    chatSessions?: ChatSessionOrderByRelationAggregateInput
    rollingMemories?: RollingMemoryOrderByRelationAggregateInput
    lookupMemories?: LookupMemoryOrderByRelationAggregateInput
    ledger?: LedgerMemoryOrderByWithRelationInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    password?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    chatSessions?: ChatSessionListRelationFilter
    rollingMemories?: RollingMemoryListRelationFilter
    lookupMemories?: LookupMemoryListRelationFilter
    ledger?: XOR<LedgerMemoryNullableScalarRelationFilter, LedgerMemoryWhereInput> | null
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type ChatSessionWhereInput = {
    AND?: ChatSessionWhereInput | ChatSessionWhereInput[]
    OR?: ChatSessionWhereInput[]
    NOT?: ChatSessionWhereInput | ChatSessionWhereInput[]
    id?: StringFilter<"ChatSession"> | string
    title?: StringFilter<"ChatSession"> | string
    createdAt?: DateTimeFilter<"ChatSession"> | Date | string
    updatedAt?: DateTimeFilter<"ChatSession"> | Date | string
    userId?: StringFilter<"ChatSession"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    rollingMemories?: RollingMemoryListRelationFilter
    lookupMemories?: LookupMemoryListRelationFilter
  }

  export type ChatSessionOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    user?: UserOrderByWithRelationInput
    rollingMemories?: RollingMemoryOrderByRelationAggregateInput
    lookupMemories?: LookupMemoryOrderByRelationAggregateInput
  }

  export type ChatSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ChatSessionWhereInput | ChatSessionWhereInput[]
    OR?: ChatSessionWhereInput[]
    NOT?: ChatSessionWhereInput | ChatSessionWhereInput[]
    title?: StringFilter<"ChatSession"> | string
    createdAt?: DateTimeFilter<"ChatSession"> | Date | string
    updatedAt?: DateTimeFilter<"ChatSession"> | Date | string
    userId?: StringFilter<"ChatSession"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    rollingMemories?: RollingMemoryListRelationFilter
    lookupMemories?: LookupMemoryListRelationFilter
  }, "id">

  export type ChatSessionOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    _count?: ChatSessionCountOrderByAggregateInput
    _max?: ChatSessionMaxOrderByAggregateInput
    _min?: ChatSessionMinOrderByAggregateInput
  }

  export type ChatSessionScalarWhereWithAggregatesInput = {
    AND?: ChatSessionScalarWhereWithAggregatesInput | ChatSessionScalarWhereWithAggregatesInput[]
    OR?: ChatSessionScalarWhereWithAggregatesInput[]
    NOT?: ChatSessionScalarWhereWithAggregatesInput | ChatSessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ChatSession"> | string
    title?: StringWithAggregatesFilter<"ChatSession"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ChatSession"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ChatSession"> | Date | string
    userId?: StringWithAggregatesFilter<"ChatSession"> | string
  }

  export type RollingMemoryWhereInput = {
    AND?: RollingMemoryWhereInput | RollingMemoryWhereInput[]
    OR?: RollingMemoryWhereInput[]
    NOT?: RollingMemoryWhereInput | RollingMemoryWhereInput[]
    id?: StringFilter<"RollingMemory"> | string
    timestamp?: DateTimeFilter<"RollingMemory"> | Date | string
    message?: StringFilter<"RollingMemory"> | string
    assistantReply?: StringNullableFilter<"RollingMemory"> | string | null
    emotion?: StringFilter<"RollingMemory"> | string
    intensity?: IntFilter<"RollingMemory"> | number
    userId?: StringFilter<"RollingMemory"> | string
    sessionId?: StringFilter<"RollingMemory"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    session?: XOR<ChatSessionScalarRelationFilter, ChatSessionWhereInput>
  }

  export type RollingMemoryOrderByWithRelationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    message?: SortOrder
    assistantReply?: SortOrderInput | SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    user?: UserOrderByWithRelationInput
    session?: ChatSessionOrderByWithRelationInput
  }

  export type RollingMemoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RollingMemoryWhereInput | RollingMemoryWhereInput[]
    OR?: RollingMemoryWhereInput[]
    NOT?: RollingMemoryWhereInput | RollingMemoryWhereInput[]
    timestamp?: DateTimeFilter<"RollingMemory"> | Date | string
    message?: StringFilter<"RollingMemory"> | string
    assistantReply?: StringNullableFilter<"RollingMemory"> | string | null
    emotion?: StringFilter<"RollingMemory"> | string
    intensity?: IntFilter<"RollingMemory"> | number
    userId?: StringFilter<"RollingMemory"> | string
    sessionId?: StringFilter<"RollingMemory"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    session?: XOR<ChatSessionScalarRelationFilter, ChatSessionWhereInput>
  }, "id">

  export type RollingMemoryOrderByWithAggregationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    message?: SortOrder
    assistantReply?: SortOrderInput | SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    _count?: RollingMemoryCountOrderByAggregateInput
    _avg?: RollingMemoryAvgOrderByAggregateInput
    _max?: RollingMemoryMaxOrderByAggregateInput
    _min?: RollingMemoryMinOrderByAggregateInput
    _sum?: RollingMemorySumOrderByAggregateInput
  }

  export type RollingMemoryScalarWhereWithAggregatesInput = {
    AND?: RollingMemoryScalarWhereWithAggregatesInput | RollingMemoryScalarWhereWithAggregatesInput[]
    OR?: RollingMemoryScalarWhereWithAggregatesInput[]
    NOT?: RollingMemoryScalarWhereWithAggregatesInput | RollingMemoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RollingMemory"> | string
    timestamp?: DateTimeWithAggregatesFilter<"RollingMemory"> | Date | string
    message?: StringWithAggregatesFilter<"RollingMemory"> | string
    assistantReply?: StringNullableWithAggregatesFilter<"RollingMemory"> | string | null
    emotion?: StringWithAggregatesFilter<"RollingMemory"> | string
    intensity?: IntWithAggregatesFilter<"RollingMemory"> | number
    userId?: StringWithAggregatesFilter<"RollingMemory"> | string
    sessionId?: StringWithAggregatesFilter<"RollingMemory"> | string
  }

  export type LookupMemoryWhereInput = {
    AND?: LookupMemoryWhereInput | LookupMemoryWhereInput[]
    OR?: LookupMemoryWhereInput[]
    NOT?: LookupMemoryWhereInput | LookupMemoryWhereInput[]
    id?: StringFilter<"LookupMemory"> | string
    userId?: StringFilter<"LookupMemory"> | string
    sessionId?: StringFilter<"LookupMemory"> | string
    startTime?: DateTimeFilter<"LookupMemory"> | Date | string
    endTime?: DateTimeFilter<"LookupMemory"> | Date | string
    summary?: StringFilter<"LookupMemory"> | string
    emotion?: StringFilter<"LookupMemory"> | string
    intensity?: IntFilter<"LookupMemory"> | number
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    session?: XOR<ChatSessionScalarRelationFilter, ChatSessionWhereInput>
  }

  export type LookupMemoryOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    summary?: SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
    user?: UserOrderByWithRelationInput
    session?: ChatSessionOrderByWithRelationInput
  }

  export type LookupMemoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: LookupMemoryWhereInput | LookupMemoryWhereInput[]
    OR?: LookupMemoryWhereInput[]
    NOT?: LookupMemoryWhereInput | LookupMemoryWhereInput[]
    userId?: StringFilter<"LookupMemory"> | string
    sessionId?: StringFilter<"LookupMemory"> | string
    startTime?: DateTimeFilter<"LookupMemory"> | Date | string
    endTime?: DateTimeFilter<"LookupMemory"> | Date | string
    summary?: StringFilter<"LookupMemory"> | string
    emotion?: StringFilter<"LookupMemory"> | string
    intensity?: IntFilter<"LookupMemory"> | number
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    session?: XOR<ChatSessionScalarRelationFilter, ChatSessionWhereInput>
  }, "id">

  export type LookupMemoryOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    summary?: SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
    _count?: LookupMemoryCountOrderByAggregateInput
    _avg?: LookupMemoryAvgOrderByAggregateInput
    _max?: LookupMemoryMaxOrderByAggregateInput
    _min?: LookupMemoryMinOrderByAggregateInput
    _sum?: LookupMemorySumOrderByAggregateInput
  }

  export type LookupMemoryScalarWhereWithAggregatesInput = {
    AND?: LookupMemoryScalarWhereWithAggregatesInput | LookupMemoryScalarWhereWithAggregatesInput[]
    OR?: LookupMemoryScalarWhereWithAggregatesInput[]
    NOT?: LookupMemoryScalarWhereWithAggregatesInput | LookupMemoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LookupMemory"> | string
    userId?: StringWithAggregatesFilter<"LookupMemory"> | string
    sessionId?: StringWithAggregatesFilter<"LookupMemory"> | string
    startTime?: DateTimeWithAggregatesFilter<"LookupMemory"> | Date | string
    endTime?: DateTimeWithAggregatesFilter<"LookupMemory"> | Date | string
    summary?: StringWithAggregatesFilter<"LookupMemory"> | string
    emotion?: StringWithAggregatesFilter<"LookupMemory"> | string
    intensity?: IntWithAggregatesFilter<"LookupMemory"> | number
  }

  export type LedgerMemoryWhereInput = {
    AND?: LedgerMemoryWhereInput | LedgerMemoryWhereInput[]
    OR?: LedgerMemoryWhereInput[]
    NOT?: LedgerMemoryWhereInput | LedgerMemoryWhereInput[]
    id?: StringFilter<"LedgerMemory"> | string
    userId?: StringFilter<"LedgerMemory"> | string
    lastLookupAt?: DateTimeFilter<"LedgerMemory"> | Date | string
    emotions?: StringNullableListFilter<"LedgerMemory">
    trendSequence?: FloatNullableListFilter<"LedgerMemory">
    updatedAt?: DateTimeFilter<"LedgerMemory"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type LedgerMemoryOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    lastLookupAt?: SortOrder
    emotions?: SortOrder
    trendSequence?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type LedgerMemoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId?: string
    AND?: LedgerMemoryWhereInput | LedgerMemoryWhereInput[]
    OR?: LedgerMemoryWhereInput[]
    NOT?: LedgerMemoryWhereInput | LedgerMemoryWhereInput[]
    lastLookupAt?: DateTimeFilter<"LedgerMemory"> | Date | string
    emotions?: StringNullableListFilter<"LedgerMemory">
    trendSequence?: FloatNullableListFilter<"LedgerMemory">
    updatedAt?: DateTimeFilter<"LedgerMemory"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "userId">

  export type LedgerMemoryOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    lastLookupAt?: SortOrder
    emotions?: SortOrder
    trendSequence?: SortOrder
    updatedAt?: SortOrder
    _count?: LedgerMemoryCountOrderByAggregateInput
    _avg?: LedgerMemoryAvgOrderByAggregateInput
    _max?: LedgerMemoryMaxOrderByAggregateInput
    _min?: LedgerMemoryMinOrderByAggregateInput
    _sum?: LedgerMemorySumOrderByAggregateInput
  }

  export type LedgerMemoryScalarWhereWithAggregatesInput = {
    AND?: LedgerMemoryScalarWhereWithAggregatesInput | LedgerMemoryScalarWhereWithAggregatesInput[]
    OR?: LedgerMemoryScalarWhereWithAggregatesInput[]
    NOT?: LedgerMemoryScalarWhereWithAggregatesInput | LedgerMemoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LedgerMemory"> | string
    userId?: StringWithAggregatesFilter<"LedgerMemory"> | string
    lastLookupAt?: DateTimeWithAggregatesFilter<"LedgerMemory"> | Date | string
    emotions?: StringNullableListFilter<"LedgerMemory">
    trendSequence?: FloatNullableListFilter<"LedgerMemory">
    updatedAt?: DateTimeWithAggregatesFilter<"LedgerMemory"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    chatSessions?: ChatSessionCreateNestedManyWithoutUserInput
    rollingMemories?: RollingMemoryCreateNestedManyWithoutUserInput
    lookupMemories?: LookupMemoryCreateNestedManyWithoutUserInput
    ledger?: LedgerMemoryCreateNestedOneWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    chatSessions?: ChatSessionUncheckedCreateNestedManyWithoutUserInput
    rollingMemories?: RollingMemoryUncheckedCreateNestedManyWithoutUserInput
    lookupMemories?: LookupMemoryUncheckedCreateNestedManyWithoutUserInput
    ledger?: LedgerMemoryUncheckedCreateNestedOneWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatSessions?: ChatSessionUpdateManyWithoutUserNestedInput
    rollingMemories?: RollingMemoryUpdateManyWithoutUserNestedInput
    lookupMemories?: LookupMemoryUpdateManyWithoutUserNestedInput
    ledger?: LedgerMemoryUpdateOneWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatSessions?: ChatSessionUncheckedUpdateManyWithoutUserNestedInput
    rollingMemories?: RollingMemoryUncheckedUpdateManyWithoutUserNestedInput
    lookupMemories?: LookupMemoryUncheckedUpdateManyWithoutUserNestedInput
    ledger?: LedgerMemoryUncheckedUpdateOneWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatSessionCreateInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutChatSessionsInput
    rollingMemories?: RollingMemoryCreateNestedManyWithoutSessionInput
    lookupMemories?: LookupMemoryCreateNestedManyWithoutSessionInput
  }

  export type ChatSessionUncheckedCreateInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    rollingMemories?: RollingMemoryUncheckedCreateNestedManyWithoutSessionInput
    lookupMemories?: LookupMemoryUncheckedCreateNestedManyWithoutSessionInput
  }

  export type ChatSessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutChatSessionsNestedInput
    rollingMemories?: RollingMemoryUpdateManyWithoutSessionNestedInput
    lookupMemories?: LookupMemoryUpdateManyWithoutSessionNestedInput
  }

  export type ChatSessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    rollingMemories?: RollingMemoryUncheckedUpdateManyWithoutSessionNestedInput
    lookupMemories?: LookupMemoryUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type ChatSessionCreateManyInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
  }

  export type ChatSessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChatSessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
  }

  export type RollingMemoryCreateInput = {
    id?: string
    timestamp?: Date | string
    message: string
    assistantReply?: string | null
    emotion: string
    intensity: number
    user: UserCreateNestedOneWithoutRollingMemoriesInput
    session: ChatSessionCreateNestedOneWithoutRollingMemoriesInput
  }

  export type RollingMemoryUncheckedCreateInput = {
    id?: string
    timestamp?: Date | string
    message: string
    assistantReply?: string | null
    emotion: string
    intensity: number
    userId: string
    sessionId: string
  }

  export type RollingMemoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    user?: UserUpdateOneRequiredWithoutRollingMemoriesNestedInput
    session?: ChatSessionUpdateOneRequiredWithoutRollingMemoriesNestedInput
  }

  export type RollingMemoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    userId?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
  }

  export type RollingMemoryCreateManyInput = {
    id?: string
    timestamp?: Date | string
    message: string
    assistantReply?: string | null
    emotion: string
    intensity: number
    userId: string
    sessionId: string
  }

  export type RollingMemoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
  }

  export type RollingMemoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    userId?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
  }

  export type LookupMemoryCreateInput = {
    id?: string
    startTime: Date | string
    endTime: Date | string
    summary: string
    emotion: string
    intensity: number
    user: UserCreateNestedOneWithoutLookupMemoriesInput
    session: ChatSessionCreateNestedOneWithoutLookupMemoriesInput
  }

  export type LookupMemoryUncheckedCreateInput = {
    id?: string
    userId: string
    sessionId: string
    startTime: Date | string
    endTime: Date | string
    summary: string
    emotion: string
    intensity: number
  }

  export type LookupMemoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    user?: UserUpdateOneRequiredWithoutLookupMemoriesNestedInput
    session?: ChatSessionUpdateOneRequiredWithoutLookupMemoriesNestedInput
  }

  export type LookupMemoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
  }

  export type LookupMemoryCreateManyInput = {
    id?: string
    userId: string
    sessionId: string
    startTime: Date | string
    endTime: Date | string
    summary: string
    emotion: string
    intensity: number
  }

  export type LookupMemoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
  }

  export type LookupMemoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
  }

  export type LedgerMemoryCreateInput = {
    id?: string
    lastLookupAt?: Date | string
    emotions?: LedgerMemoryCreateemotionsInput | string[]
    trendSequence?: LedgerMemoryCreatetrendSequenceInput | number[]
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutLedgerInput
  }

  export type LedgerMemoryUncheckedCreateInput = {
    id?: string
    userId: string
    lastLookupAt?: Date | string
    emotions?: LedgerMemoryCreateemotionsInput | string[]
    trendSequence?: LedgerMemoryCreatetrendSequenceInput | number[]
    updatedAt?: Date | string
  }

  export type LedgerMemoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    lastLookupAt?: DateTimeFieldUpdateOperationsInput | Date | string
    emotions?: LedgerMemoryUpdateemotionsInput | string[]
    trendSequence?: LedgerMemoryUpdatetrendSequenceInput | number[]
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutLedgerNestedInput
  }

  export type LedgerMemoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    lastLookupAt?: DateTimeFieldUpdateOperationsInput | Date | string
    emotions?: LedgerMemoryUpdateemotionsInput | string[]
    trendSequence?: LedgerMemoryUpdatetrendSequenceInput | number[]
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LedgerMemoryCreateManyInput = {
    id?: string
    userId: string
    lastLookupAt?: Date | string
    emotions?: LedgerMemoryCreateemotionsInput | string[]
    trendSequence?: LedgerMemoryCreatetrendSequenceInput | number[]
    updatedAt?: Date | string
  }

  export type LedgerMemoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    lastLookupAt?: DateTimeFieldUpdateOperationsInput | Date | string
    emotions?: LedgerMemoryUpdateemotionsInput | string[]
    trendSequence?: LedgerMemoryUpdatetrendSequenceInput | number[]
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LedgerMemoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    lastLookupAt?: DateTimeFieldUpdateOperationsInput | Date | string
    emotions?: LedgerMemoryUpdateemotionsInput | string[]
    trendSequence?: LedgerMemoryUpdatetrendSequenceInput | number[]
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ChatSessionListRelationFilter = {
    every?: ChatSessionWhereInput
    some?: ChatSessionWhereInput
    none?: ChatSessionWhereInput
  }

  export type RollingMemoryListRelationFilter = {
    every?: RollingMemoryWhereInput
    some?: RollingMemoryWhereInput
    none?: RollingMemoryWhereInput
  }

  export type LookupMemoryListRelationFilter = {
    every?: LookupMemoryWhereInput
    some?: LookupMemoryWhereInput
    none?: LookupMemoryWhereInput
  }

  export type LedgerMemoryNullableScalarRelationFilter = {
    is?: LedgerMemoryWhereInput | null
    isNot?: LedgerMemoryWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ChatSessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RollingMemoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LookupMemoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ChatSessionCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
  }

  export type ChatSessionMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
  }

  export type ChatSessionMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type ChatSessionScalarRelationFilter = {
    is?: ChatSessionWhereInput
    isNot?: ChatSessionWhereInput
  }

  export type RollingMemoryCountOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    message?: SortOrder
    assistantReply?: SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
  }

  export type RollingMemoryAvgOrderByAggregateInput = {
    intensity?: SortOrder
  }

  export type RollingMemoryMaxOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    message?: SortOrder
    assistantReply?: SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
  }

  export type RollingMemoryMinOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    message?: SortOrder
    assistantReply?: SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
  }

  export type RollingMemorySumOrderByAggregateInput = {
    intensity?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type LookupMemoryCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    summary?: SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
  }

  export type LookupMemoryAvgOrderByAggregateInput = {
    intensity?: SortOrder
  }

  export type LookupMemoryMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    summary?: SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
  }

  export type LookupMemoryMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    summary?: SortOrder
    emotion?: SortOrder
    intensity?: SortOrder
  }

  export type LookupMemorySumOrderByAggregateInput = {
    intensity?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type FloatNullableListFilter<$PrismaModel = never> = {
    equals?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    has?: number | FloatFieldRefInput<$PrismaModel> | null
    hasEvery?: number[] | ListFloatFieldRefInput<$PrismaModel>
    hasSome?: number[] | ListFloatFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type LedgerMemoryCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    lastLookupAt?: SortOrder
    emotions?: SortOrder
    trendSequence?: SortOrder
    updatedAt?: SortOrder
  }

  export type LedgerMemoryAvgOrderByAggregateInput = {
    trendSequence?: SortOrder
  }

  export type LedgerMemoryMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    lastLookupAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LedgerMemoryMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    lastLookupAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LedgerMemorySumOrderByAggregateInput = {
    trendSequence?: SortOrder
  }

  export type ChatSessionCreateNestedManyWithoutUserInput = {
    create?: XOR<ChatSessionCreateWithoutUserInput, ChatSessionUncheckedCreateWithoutUserInput> | ChatSessionCreateWithoutUserInput[] | ChatSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatSessionCreateOrConnectWithoutUserInput | ChatSessionCreateOrConnectWithoutUserInput[]
    createMany?: ChatSessionCreateManyUserInputEnvelope
    connect?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
  }

  export type RollingMemoryCreateNestedManyWithoutUserInput = {
    create?: XOR<RollingMemoryCreateWithoutUserInput, RollingMemoryUncheckedCreateWithoutUserInput> | RollingMemoryCreateWithoutUserInput[] | RollingMemoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RollingMemoryCreateOrConnectWithoutUserInput | RollingMemoryCreateOrConnectWithoutUserInput[]
    createMany?: RollingMemoryCreateManyUserInputEnvelope
    connect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
  }

  export type LookupMemoryCreateNestedManyWithoutUserInput = {
    create?: XOR<LookupMemoryCreateWithoutUserInput, LookupMemoryUncheckedCreateWithoutUserInput> | LookupMemoryCreateWithoutUserInput[] | LookupMemoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: LookupMemoryCreateOrConnectWithoutUserInput | LookupMemoryCreateOrConnectWithoutUserInput[]
    createMany?: LookupMemoryCreateManyUserInputEnvelope
    connect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
  }

  export type LedgerMemoryCreateNestedOneWithoutUserInput = {
    create?: XOR<LedgerMemoryCreateWithoutUserInput, LedgerMemoryUncheckedCreateWithoutUserInput>
    connectOrCreate?: LedgerMemoryCreateOrConnectWithoutUserInput
    connect?: LedgerMemoryWhereUniqueInput
  }

  export type ChatSessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ChatSessionCreateWithoutUserInput, ChatSessionUncheckedCreateWithoutUserInput> | ChatSessionCreateWithoutUserInput[] | ChatSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatSessionCreateOrConnectWithoutUserInput | ChatSessionCreateOrConnectWithoutUserInput[]
    createMany?: ChatSessionCreateManyUserInputEnvelope
    connect?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
  }

  export type RollingMemoryUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<RollingMemoryCreateWithoutUserInput, RollingMemoryUncheckedCreateWithoutUserInput> | RollingMemoryCreateWithoutUserInput[] | RollingMemoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RollingMemoryCreateOrConnectWithoutUserInput | RollingMemoryCreateOrConnectWithoutUserInput[]
    createMany?: RollingMemoryCreateManyUserInputEnvelope
    connect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
  }

  export type LookupMemoryUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<LookupMemoryCreateWithoutUserInput, LookupMemoryUncheckedCreateWithoutUserInput> | LookupMemoryCreateWithoutUserInput[] | LookupMemoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: LookupMemoryCreateOrConnectWithoutUserInput | LookupMemoryCreateOrConnectWithoutUserInput[]
    createMany?: LookupMemoryCreateManyUserInputEnvelope
    connect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
  }

  export type LedgerMemoryUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<LedgerMemoryCreateWithoutUserInput, LedgerMemoryUncheckedCreateWithoutUserInput>
    connectOrCreate?: LedgerMemoryCreateOrConnectWithoutUserInput
    connect?: LedgerMemoryWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ChatSessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<ChatSessionCreateWithoutUserInput, ChatSessionUncheckedCreateWithoutUserInput> | ChatSessionCreateWithoutUserInput[] | ChatSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatSessionCreateOrConnectWithoutUserInput | ChatSessionCreateOrConnectWithoutUserInput[]
    upsert?: ChatSessionUpsertWithWhereUniqueWithoutUserInput | ChatSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ChatSessionCreateManyUserInputEnvelope
    set?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
    disconnect?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
    delete?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
    connect?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
    update?: ChatSessionUpdateWithWhereUniqueWithoutUserInput | ChatSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ChatSessionUpdateManyWithWhereWithoutUserInput | ChatSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ChatSessionScalarWhereInput | ChatSessionScalarWhereInput[]
  }

  export type RollingMemoryUpdateManyWithoutUserNestedInput = {
    create?: XOR<RollingMemoryCreateWithoutUserInput, RollingMemoryUncheckedCreateWithoutUserInput> | RollingMemoryCreateWithoutUserInput[] | RollingMemoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RollingMemoryCreateOrConnectWithoutUserInput | RollingMemoryCreateOrConnectWithoutUserInput[]
    upsert?: RollingMemoryUpsertWithWhereUniqueWithoutUserInput | RollingMemoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RollingMemoryCreateManyUserInputEnvelope
    set?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    disconnect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    delete?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    connect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    update?: RollingMemoryUpdateWithWhereUniqueWithoutUserInput | RollingMemoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RollingMemoryUpdateManyWithWhereWithoutUserInput | RollingMemoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RollingMemoryScalarWhereInput | RollingMemoryScalarWhereInput[]
  }

  export type LookupMemoryUpdateManyWithoutUserNestedInput = {
    create?: XOR<LookupMemoryCreateWithoutUserInput, LookupMemoryUncheckedCreateWithoutUserInput> | LookupMemoryCreateWithoutUserInput[] | LookupMemoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: LookupMemoryCreateOrConnectWithoutUserInput | LookupMemoryCreateOrConnectWithoutUserInput[]
    upsert?: LookupMemoryUpsertWithWhereUniqueWithoutUserInput | LookupMemoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: LookupMemoryCreateManyUserInputEnvelope
    set?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    disconnect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    delete?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    connect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    update?: LookupMemoryUpdateWithWhereUniqueWithoutUserInput | LookupMemoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: LookupMemoryUpdateManyWithWhereWithoutUserInput | LookupMemoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: LookupMemoryScalarWhereInput | LookupMemoryScalarWhereInput[]
  }

  export type LedgerMemoryUpdateOneWithoutUserNestedInput = {
    create?: XOR<LedgerMemoryCreateWithoutUserInput, LedgerMemoryUncheckedCreateWithoutUserInput>
    connectOrCreate?: LedgerMemoryCreateOrConnectWithoutUserInput
    upsert?: LedgerMemoryUpsertWithoutUserInput
    disconnect?: LedgerMemoryWhereInput | boolean
    delete?: LedgerMemoryWhereInput | boolean
    connect?: LedgerMemoryWhereUniqueInput
    update?: XOR<XOR<LedgerMemoryUpdateToOneWithWhereWithoutUserInput, LedgerMemoryUpdateWithoutUserInput>, LedgerMemoryUncheckedUpdateWithoutUserInput>
  }

  export type ChatSessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ChatSessionCreateWithoutUserInput, ChatSessionUncheckedCreateWithoutUserInput> | ChatSessionCreateWithoutUserInput[] | ChatSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChatSessionCreateOrConnectWithoutUserInput | ChatSessionCreateOrConnectWithoutUserInput[]
    upsert?: ChatSessionUpsertWithWhereUniqueWithoutUserInput | ChatSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ChatSessionCreateManyUserInputEnvelope
    set?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
    disconnect?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
    delete?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
    connect?: ChatSessionWhereUniqueInput | ChatSessionWhereUniqueInput[]
    update?: ChatSessionUpdateWithWhereUniqueWithoutUserInput | ChatSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ChatSessionUpdateManyWithWhereWithoutUserInput | ChatSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ChatSessionScalarWhereInput | ChatSessionScalarWhereInput[]
  }

  export type RollingMemoryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<RollingMemoryCreateWithoutUserInput, RollingMemoryUncheckedCreateWithoutUserInput> | RollingMemoryCreateWithoutUserInput[] | RollingMemoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RollingMemoryCreateOrConnectWithoutUserInput | RollingMemoryCreateOrConnectWithoutUserInput[]
    upsert?: RollingMemoryUpsertWithWhereUniqueWithoutUserInput | RollingMemoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RollingMemoryCreateManyUserInputEnvelope
    set?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    disconnect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    delete?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    connect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    update?: RollingMemoryUpdateWithWhereUniqueWithoutUserInput | RollingMemoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RollingMemoryUpdateManyWithWhereWithoutUserInput | RollingMemoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RollingMemoryScalarWhereInput | RollingMemoryScalarWhereInput[]
  }

  export type LookupMemoryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<LookupMemoryCreateWithoutUserInput, LookupMemoryUncheckedCreateWithoutUserInput> | LookupMemoryCreateWithoutUserInput[] | LookupMemoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: LookupMemoryCreateOrConnectWithoutUserInput | LookupMemoryCreateOrConnectWithoutUserInput[]
    upsert?: LookupMemoryUpsertWithWhereUniqueWithoutUserInput | LookupMemoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: LookupMemoryCreateManyUserInputEnvelope
    set?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    disconnect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    delete?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    connect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    update?: LookupMemoryUpdateWithWhereUniqueWithoutUserInput | LookupMemoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: LookupMemoryUpdateManyWithWhereWithoutUserInput | LookupMemoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: LookupMemoryScalarWhereInput | LookupMemoryScalarWhereInput[]
  }

  export type LedgerMemoryUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<LedgerMemoryCreateWithoutUserInput, LedgerMemoryUncheckedCreateWithoutUserInput>
    connectOrCreate?: LedgerMemoryCreateOrConnectWithoutUserInput
    upsert?: LedgerMemoryUpsertWithoutUserInput
    disconnect?: LedgerMemoryWhereInput | boolean
    delete?: LedgerMemoryWhereInput | boolean
    connect?: LedgerMemoryWhereUniqueInput
    update?: XOR<XOR<LedgerMemoryUpdateToOneWithWhereWithoutUserInput, LedgerMemoryUpdateWithoutUserInput>, LedgerMemoryUncheckedUpdateWithoutUserInput>
  }

  export type UserCreateNestedOneWithoutChatSessionsInput = {
    create?: XOR<UserCreateWithoutChatSessionsInput, UserUncheckedCreateWithoutChatSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutChatSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type RollingMemoryCreateNestedManyWithoutSessionInput = {
    create?: XOR<RollingMemoryCreateWithoutSessionInput, RollingMemoryUncheckedCreateWithoutSessionInput> | RollingMemoryCreateWithoutSessionInput[] | RollingMemoryUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: RollingMemoryCreateOrConnectWithoutSessionInput | RollingMemoryCreateOrConnectWithoutSessionInput[]
    createMany?: RollingMemoryCreateManySessionInputEnvelope
    connect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
  }

  export type LookupMemoryCreateNestedManyWithoutSessionInput = {
    create?: XOR<LookupMemoryCreateWithoutSessionInput, LookupMemoryUncheckedCreateWithoutSessionInput> | LookupMemoryCreateWithoutSessionInput[] | LookupMemoryUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: LookupMemoryCreateOrConnectWithoutSessionInput | LookupMemoryCreateOrConnectWithoutSessionInput[]
    createMany?: LookupMemoryCreateManySessionInputEnvelope
    connect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
  }

  export type RollingMemoryUncheckedCreateNestedManyWithoutSessionInput = {
    create?: XOR<RollingMemoryCreateWithoutSessionInput, RollingMemoryUncheckedCreateWithoutSessionInput> | RollingMemoryCreateWithoutSessionInput[] | RollingMemoryUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: RollingMemoryCreateOrConnectWithoutSessionInput | RollingMemoryCreateOrConnectWithoutSessionInput[]
    createMany?: RollingMemoryCreateManySessionInputEnvelope
    connect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
  }

  export type LookupMemoryUncheckedCreateNestedManyWithoutSessionInput = {
    create?: XOR<LookupMemoryCreateWithoutSessionInput, LookupMemoryUncheckedCreateWithoutSessionInput> | LookupMemoryCreateWithoutSessionInput[] | LookupMemoryUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: LookupMemoryCreateOrConnectWithoutSessionInput | LookupMemoryCreateOrConnectWithoutSessionInput[]
    createMany?: LookupMemoryCreateManySessionInputEnvelope
    connect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutChatSessionsNestedInput = {
    create?: XOR<UserCreateWithoutChatSessionsInput, UserUncheckedCreateWithoutChatSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutChatSessionsInput
    upsert?: UserUpsertWithoutChatSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutChatSessionsInput, UserUpdateWithoutChatSessionsInput>, UserUncheckedUpdateWithoutChatSessionsInput>
  }

  export type RollingMemoryUpdateManyWithoutSessionNestedInput = {
    create?: XOR<RollingMemoryCreateWithoutSessionInput, RollingMemoryUncheckedCreateWithoutSessionInput> | RollingMemoryCreateWithoutSessionInput[] | RollingMemoryUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: RollingMemoryCreateOrConnectWithoutSessionInput | RollingMemoryCreateOrConnectWithoutSessionInput[]
    upsert?: RollingMemoryUpsertWithWhereUniqueWithoutSessionInput | RollingMemoryUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: RollingMemoryCreateManySessionInputEnvelope
    set?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    disconnect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    delete?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    connect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    update?: RollingMemoryUpdateWithWhereUniqueWithoutSessionInput | RollingMemoryUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: RollingMemoryUpdateManyWithWhereWithoutSessionInput | RollingMemoryUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: RollingMemoryScalarWhereInput | RollingMemoryScalarWhereInput[]
  }

  export type LookupMemoryUpdateManyWithoutSessionNestedInput = {
    create?: XOR<LookupMemoryCreateWithoutSessionInput, LookupMemoryUncheckedCreateWithoutSessionInput> | LookupMemoryCreateWithoutSessionInput[] | LookupMemoryUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: LookupMemoryCreateOrConnectWithoutSessionInput | LookupMemoryCreateOrConnectWithoutSessionInput[]
    upsert?: LookupMemoryUpsertWithWhereUniqueWithoutSessionInput | LookupMemoryUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: LookupMemoryCreateManySessionInputEnvelope
    set?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    disconnect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    delete?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    connect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    update?: LookupMemoryUpdateWithWhereUniqueWithoutSessionInput | LookupMemoryUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: LookupMemoryUpdateManyWithWhereWithoutSessionInput | LookupMemoryUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: LookupMemoryScalarWhereInput | LookupMemoryScalarWhereInput[]
  }

  export type RollingMemoryUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: XOR<RollingMemoryCreateWithoutSessionInput, RollingMemoryUncheckedCreateWithoutSessionInput> | RollingMemoryCreateWithoutSessionInput[] | RollingMemoryUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: RollingMemoryCreateOrConnectWithoutSessionInput | RollingMemoryCreateOrConnectWithoutSessionInput[]
    upsert?: RollingMemoryUpsertWithWhereUniqueWithoutSessionInput | RollingMemoryUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: RollingMemoryCreateManySessionInputEnvelope
    set?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    disconnect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    delete?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    connect?: RollingMemoryWhereUniqueInput | RollingMemoryWhereUniqueInput[]
    update?: RollingMemoryUpdateWithWhereUniqueWithoutSessionInput | RollingMemoryUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: RollingMemoryUpdateManyWithWhereWithoutSessionInput | RollingMemoryUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: RollingMemoryScalarWhereInput | RollingMemoryScalarWhereInput[]
  }

  export type LookupMemoryUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: XOR<LookupMemoryCreateWithoutSessionInput, LookupMemoryUncheckedCreateWithoutSessionInput> | LookupMemoryCreateWithoutSessionInput[] | LookupMemoryUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: LookupMemoryCreateOrConnectWithoutSessionInput | LookupMemoryCreateOrConnectWithoutSessionInput[]
    upsert?: LookupMemoryUpsertWithWhereUniqueWithoutSessionInput | LookupMemoryUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: LookupMemoryCreateManySessionInputEnvelope
    set?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    disconnect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    delete?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    connect?: LookupMemoryWhereUniqueInput | LookupMemoryWhereUniqueInput[]
    update?: LookupMemoryUpdateWithWhereUniqueWithoutSessionInput | LookupMemoryUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: LookupMemoryUpdateManyWithWhereWithoutSessionInput | LookupMemoryUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: LookupMemoryScalarWhereInput | LookupMemoryScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutRollingMemoriesInput = {
    create?: XOR<UserCreateWithoutRollingMemoriesInput, UserUncheckedCreateWithoutRollingMemoriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutRollingMemoriesInput
    connect?: UserWhereUniqueInput
  }

  export type ChatSessionCreateNestedOneWithoutRollingMemoriesInput = {
    create?: XOR<ChatSessionCreateWithoutRollingMemoriesInput, ChatSessionUncheckedCreateWithoutRollingMemoriesInput>
    connectOrCreate?: ChatSessionCreateOrConnectWithoutRollingMemoriesInput
    connect?: ChatSessionWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserUpdateOneRequiredWithoutRollingMemoriesNestedInput = {
    create?: XOR<UserCreateWithoutRollingMemoriesInput, UserUncheckedCreateWithoutRollingMemoriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutRollingMemoriesInput
    upsert?: UserUpsertWithoutRollingMemoriesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRollingMemoriesInput, UserUpdateWithoutRollingMemoriesInput>, UserUncheckedUpdateWithoutRollingMemoriesInput>
  }

  export type ChatSessionUpdateOneRequiredWithoutRollingMemoriesNestedInput = {
    create?: XOR<ChatSessionCreateWithoutRollingMemoriesInput, ChatSessionUncheckedCreateWithoutRollingMemoriesInput>
    connectOrCreate?: ChatSessionCreateOrConnectWithoutRollingMemoriesInput
    upsert?: ChatSessionUpsertWithoutRollingMemoriesInput
    connect?: ChatSessionWhereUniqueInput
    update?: XOR<XOR<ChatSessionUpdateToOneWithWhereWithoutRollingMemoriesInput, ChatSessionUpdateWithoutRollingMemoriesInput>, ChatSessionUncheckedUpdateWithoutRollingMemoriesInput>
  }

  export type UserCreateNestedOneWithoutLookupMemoriesInput = {
    create?: XOR<UserCreateWithoutLookupMemoriesInput, UserUncheckedCreateWithoutLookupMemoriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutLookupMemoriesInput
    connect?: UserWhereUniqueInput
  }

  export type ChatSessionCreateNestedOneWithoutLookupMemoriesInput = {
    create?: XOR<ChatSessionCreateWithoutLookupMemoriesInput, ChatSessionUncheckedCreateWithoutLookupMemoriesInput>
    connectOrCreate?: ChatSessionCreateOrConnectWithoutLookupMemoriesInput
    connect?: ChatSessionWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutLookupMemoriesNestedInput = {
    create?: XOR<UserCreateWithoutLookupMemoriesInput, UserUncheckedCreateWithoutLookupMemoriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutLookupMemoriesInput
    upsert?: UserUpsertWithoutLookupMemoriesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutLookupMemoriesInput, UserUpdateWithoutLookupMemoriesInput>, UserUncheckedUpdateWithoutLookupMemoriesInput>
  }

  export type ChatSessionUpdateOneRequiredWithoutLookupMemoriesNestedInput = {
    create?: XOR<ChatSessionCreateWithoutLookupMemoriesInput, ChatSessionUncheckedCreateWithoutLookupMemoriesInput>
    connectOrCreate?: ChatSessionCreateOrConnectWithoutLookupMemoriesInput
    upsert?: ChatSessionUpsertWithoutLookupMemoriesInput
    connect?: ChatSessionWhereUniqueInput
    update?: XOR<XOR<ChatSessionUpdateToOneWithWhereWithoutLookupMemoriesInput, ChatSessionUpdateWithoutLookupMemoriesInput>, ChatSessionUncheckedUpdateWithoutLookupMemoriesInput>
  }

  export type LedgerMemoryCreateemotionsInput = {
    set: string[]
  }

  export type LedgerMemoryCreatetrendSequenceInput = {
    set: number[]
  }

  export type UserCreateNestedOneWithoutLedgerInput = {
    create?: XOR<UserCreateWithoutLedgerInput, UserUncheckedCreateWithoutLedgerInput>
    connectOrCreate?: UserCreateOrConnectWithoutLedgerInput
    connect?: UserWhereUniqueInput
  }

  export type LedgerMemoryUpdateemotionsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type LedgerMemoryUpdatetrendSequenceInput = {
    set?: number[]
    push?: number | number[]
  }

  export type UserUpdateOneRequiredWithoutLedgerNestedInput = {
    create?: XOR<UserCreateWithoutLedgerInput, UserUncheckedCreateWithoutLedgerInput>
    connectOrCreate?: UserCreateOrConnectWithoutLedgerInput
    upsert?: UserUpsertWithoutLedgerInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutLedgerInput, UserUpdateWithoutLedgerInput>, UserUncheckedUpdateWithoutLedgerInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type ChatSessionCreateWithoutUserInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    rollingMemories?: RollingMemoryCreateNestedManyWithoutSessionInput
    lookupMemories?: LookupMemoryCreateNestedManyWithoutSessionInput
  }

  export type ChatSessionUncheckedCreateWithoutUserInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    rollingMemories?: RollingMemoryUncheckedCreateNestedManyWithoutSessionInput
    lookupMemories?: LookupMemoryUncheckedCreateNestedManyWithoutSessionInput
  }

  export type ChatSessionCreateOrConnectWithoutUserInput = {
    where: ChatSessionWhereUniqueInput
    create: XOR<ChatSessionCreateWithoutUserInput, ChatSessionUncheckedCreateWithoutUserInput>
  }

  export type ChatSessionCreateManyUserInputEnvelope = {
    data: ChatSessionCreateManyUserInput | ChatSessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RollingMemoryCreateWithoutUserInput = {
    id?: string
    timestamp?: Date | string
    message: string
    assistantReply?: string | null
    emotion: string
    intensity: number
    session: ChatSessionCreateNestedOneWithoutRollingMemoriesInput
  }

  export type RollingMemoryUncheckedCreateWithoutUserInput = {
    id?: string
    timestamp?: Date | string
    message: string
    assistantReply?: string | null
    emotion: string
    intensity: number
    sessionId: string
  }

  export type RollingMemoryCreateOrConnectWithoutUserInput = {
    where: RollingMemoryWhereUniqueInput
    create: XOR<RollingMemoryCreateWithoutUserInput, RollingMemoryUncheckedCreateWithoutUserInput>
  }

  export type RollingMemoryCreateManyUserInputEnvelope = {
    data: RollingMemoryCreateManyUserInput | RollingMemoryCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type LookupMemoryCreateWithoutUserInput = {
    id?: string
    startTime: Date | string
    endTime: Date | string
    summary: string
    emotion: string
    intensity: number
    session: ChatSessionCreateNestedOneWithoutLookupMemoriesInput
  }

  export type LookupMemoryUncheckedCreateWithoutUserInput = {
    id?: string
    sessionId: string
    startTime: Date | string
    endTime: Date | string
    summary: string
    emotion: string
    intensity: number
  }

  export type LookupMemoryCreateOrConnectWithoutUserInput = {
    where: LookupMemoryWhereUniqueInput
    create: XOR<LookupMemoryCreateWithoutUserInput, LookupMemoryUncheckedCreateWithoutUserInput>
  }

  export type LookupMemoryCreateManyUserInputEnvelope = {
    data: LookupMemoryCreateManyUserInput | LookupMemoryCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type LedgerMemoryCreateWithoutUserInput = {
    id?: string
    lastLookupAt?: Date | string
    emotions?: LedgerMemoryCreateemotionsInput | string[]
    trendSequence?: LedgerMemoryCreatetrendSequenceInput | number[]
    updatedAt?: Date | string
  }

  export type LedgerMemoryUncheckedCreateWithoutUserInput = {
    id?: string
    lastLookupAt?: Date | string
    emotions?: LedgerMemoryCreateemotionsInput | string[]
    trendSequence?: LedgerMemoryCreatetrendSequenceInput | number[]
    updatedAt?: Date | string
  }

  export type LedgerMemoryCreateOrConnectWithoutUserInput = {
    where: LedgerMemoryWhereUniqueInput
    create: XOR<LedgerMemoryCreateWithoutUserInput, LedgerMemoryUncheckedCreateWithoutUserInput>
  }

  export type ChatSessionUpsertWithWhereUniqueWithoutUserInput = {
    where: ChatSessionWhereUniqueInput
    update: XOR<ChatSessionUpdateWithoutUserInput, ChatSessionUncheckedUpdateWithoutUserInput>
    create: XOR<ChatSessionCreateWithoutUserInput, ChatSessionUncheckedCreateWithoutUserInput>
  }

  export type ChatSessionUpdateWithWhereUniqueWithoutUserInput = {
    where: ChatSessionWhereUniqueInput
    data: XOR<ChatSessionUpdateWithoutUserInput, ChatSessionUncheckedUpdateWithoutUserInput>
  }

  export type ChatSessionUpdateManyWithWhereWithoutUserInput = {
    where: ChatSessionScalarWhereInput
    data: XOR<ChatSessionUpdateManyMutationInput, ChatSessionUncheckedUpdateManyWithoutUserInput>
  }

  export type ChatSessionScalarWhereInput = {
    AND?: ChatSessionScalarWhereInput | ChatSessionScalarWhereInput[]
    OR?: ChatSessionScalarWhereInput[]
    NOT?: ChatSessionScalarWhereInput | ChatSessionScalarWhereInput[]
    id?: StringFilter<"ChatSession"> | string
    title?: StringFilter<"ChatSession"> | string
    createdAt?: DateTimeFilter<"ChatSession"> | Date | string
    updatedAt?: DateTimeFilter<"ChatSession"> | Date | string
    userId?: StringFilter<"ChatSession"> | string
  }

  export type RollingMemoryUpsertWithWhereUniqueWithoutUserInput = {
    where: RollingMemoryWhereUniqueInput
    update: XOR<RollingMemoryUpdateWithoutUserInput, RollingMemoryUncheckedUpdateWithoutUserInput>
    create: XOR<RollingMemoryCreateWithoutUserInput, RollingMemoryUncheckedCreateWithoutUserInput>
  }

  export type RollingMemoryUpdateWithWhereUniqueWithoutUserInput = {
    where: RollingMemoryWhereUniqueInput
    data: XOR<RollingMemoryUpdateWithoutUserInput, RollingMemoryUncheckedUpdateWithoutUserInput>
  }

  export type RollingMemoryUpdateManyWithWhereWithoutUserInput = {
    where: RollingMemoryScalarWhereInput
    data: XOR<RollingMemoryUpdateManyMutationInput, RollingMemoryUncheckedUpdateManyWithoutUserInput>
  }

  export type RollingMemoryScalarWhereInput = {
    AND?: RollingMemoryScalarWhereInput | RollingMemoryScalarWhereInput[]
    OR?: RollingMemoryScalarWhereInput[]
    NOT?: RollingMemoryScalarWhereInput | RollingMemoryScalarWhereInput[]
    id?: StringFilter<"RollingMemory"> | string
    timestamp?: DateTimeFilter<"RollingMemory"> | Date | string
    message?: StringFilter<"RollingMemory"> | string
    assistantReply?: StringNullableFilter<"RollingMemory"> | string | null
    emotion?: StringFilter<"RollingMemory"> | string
    intensity?: IntFilter<"RollingMemory"> | number
    userId?: StringFilter<"RollingMemory"> | string
    sessionId?: StringFilter<"RollingMemory"> | string
  }

  export type LookupMemoryUpsertWithWhereUniqueWithoutUserInput = {
    where: LookupMemoryWhereUniqueInput
    update: XOR<LookupMemoryUpdateWithoutUserInput, LookupMemoryUncheckedUpdateWithoutUserInput>
    create: XOR<LookupMemoryCreateWithoutUserInput, LookupMemoryUncheckedCreateWithoutUserInput>
  }

  export type LookupMemoryUpdateWithWhereUniqueWithoutUserInput = {
    where: LookupMemoryWhereUniqueInput
    data: XOR<LookupMemoryUpdateWithoutUserInput, LookupMemoryUncheckedUpdateWithoutUserInput>
  }

  export type LookupMemoryUpdateManyWithWhereWithoutUserInput = {
    where: LookupMemoryScalarWhereInput
    data: XOR<LookupMemoryUpdateManyMutationInput, LookupMemoryUncheckedUpdateManyWithoutUserInput>
  }

  export type LookupMemoryScalarWhereInput = {
    AND?: LookupMemoryScalarWhereInput | LookupMemoryScalarWhereInput[]
    OR?: LookupMemoryScalarWhereInput[]
    NOT?: LookupMemoryScalarWhereInput | LookupMemoryScalarWhereInput[]
    id?: StringFilter<"LookupMemory"> | string
    userId?: StringFilter<"LookupMemory"> | string
    sessionId?: StringFilter<"LookupMemory"> | string
    startTime?: DateTimeFilter<"LookupMemory"> | Date | string
    endTime?: DateTimeFilter<"LookupMemory"> | Date | string
    summary?: StringFilter<"LookupMemory"> | string
    emotion?: StringFilter<"LookupMemory"> | string
    intensity?: IntFilter<"LookupMemory"> | number
  }

  export type LedgerMemoryUpsertWithoutUserInput = {
    update: XOR<LedgerMemoryUpdateWithoutUserInput, LedgerMemoryUncheckedUpdateWithoutUserInput>
    create: XOR<LedgerMemoryCreateWithoutUserInput, LedgerMemoryUncheckedCreateWithoutUserInput>
    where?: LedgerMemoryWhereInput
  }

  export type LedgerMemoryUpdateToOneWithWhereWithoutUserInput = {
    where?: LedgerMemoryWhereInput
    data: XOR<LedgerMemoryUpdateWithoutUserInput, LedgerMemoryUncheckedUpdateWithoutUserInput>
  }

  export type LedgerMemoryUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    lastLookupAt?: DateTimeFieldUpdateOperationsInput | Date | string
    emotions?: LedgerMemoryUpdateemotionsInput | string[]
    trendSequence?: LedgerMemoryUpdatetrendSequenceInput | number[]
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LedgerMemoryUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    lastLookupAt?: DateTimeFieldUpdateOperationsInput | Date | string
    emotions?: LedgerMemoryUpdateemotionsInput | string[]
    trendSequence?: LedgerMemoryUpdatetrendSequenceInput | number[]
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateWithoutChatSessionsInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    rollingMemories?: RollingMemoryCreateNestedManyWithoutUserInput
    lookupMemories?: LookupMemoryCreateNestedManyWithoutUserInput
    ledger?: LedgerMemoryCreateNestedOneWithoutUserInput
  }

  export type UserUncheckedCreateWithoutChatSessionsInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    rollingMemories?: RollingMemoryUncheckedCreateNestedManyWithoutUserInput
    lookupMemories?: LookupMemoryUncheckedCreateNestedManyWithoutUserInput
    ledger?: LedgerMemoryUncheckedCreateNestedOneWithoutUserInput
  }

  export type UserCreateOrConnectWithoutChatSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutChatSessionsInput, UserUncheckedCreateWithoutChatSessionsInput>
  }

  export type RollingMemoryCreateWithoutSessionInput = {
    id?: string
    timestamp?: Date | string
    message: string
    assistantReply?: string | null
    emotion: string
    intensity: number
    user: UserCreateNestedOneWithoutRollingMemoriesInput
  }

  export type RollingMemoryUncheckedCreateWithoutSessionInput = {
    id?: string
    timestamp?: Date | string
    message: string
    assistantReply?: string | null
    emotion: string
    intensity: number
    userId: string
  }

  export type RollingMemoryCreateOrConnectWithoutSessionInput = {
    where: RollingMemoryWhereUniqueInput
    create: XOR<RollingMemoryCreateWithoutSessionInput, RollingMemoryUncheckedCreateWithoutSessionInput>
  }

  export type RollingMemoryCreateManySessionInputEnvelope = {
    data: RollingMemoryCreateManySessionInput | RollingMemoryCreateManySessionInput[]
    skipDuplicates?: boolean
  }

  export type LookupMemoryCreateWithoutSessionInput = {
    id?: string
    startTime: Date | string
    endTime: Date | string
    summary: string
    emotion: string
    intensity: number
    user: UserCreateNestedOneWithoutLookupMemoriesInput
  }

  export type LookupMemoryUncheckedCreateWithoutSessionInput = {
    id?: string
    userId: string
    startTime: Date | string
    endTime: Date | string
    summary: string
    emotion: string
    intensity: number
  }

  export type LookupMemoryCreateOrConnectWithoutSessionInput = {
    where: LookupMemoryWhereUniqueInput
    create: XOR<LookupMemoryCreateWithoutSessionInput, LookupMemoryUncheckedCreateWithoutSessionInput>
  }

  export type LookupMemoryCreateManySessionInputEnvelope = {
    data: LookupMemoryCreateManySessionInput | LookupMemoryCreateManySessionInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutChatSessionsInput = {
    update: XOR<UserUpdateWithoutChatSessionsInput, UserUncheckedUpdateWithoutChatSessionsInput>
    create: XOR<UserCreateWithoutChatSessionsInput, UserUncheckedCreateWithoutChatSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutChatSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutChatSessionsInput, UserUncheckedUpdateWithoutChatSessionsInput>
  }

  export type UserUpdateWithoutChatSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rollingMemories?: RollingMemoryUpdateManyWithoutUserNestedInput
    lookupMemories?: LookupMemoryUpdateManyWithoutUserNestedInput
    ledger?: LedgerMemoryUpdateOneWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutChatSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rollingMemories?: RollingMemoryUncheckedUpdateManyWithoutUserNestedInput
    lookupMemories?: LookupMemoryUncheckedUpdateManyWithoutUserNestedInput
    ledger?: LedgerMemoryUncheckedUpdateOneWithoutUserNestedInput
  }

  export type RollingMemoryUpsertWithWhereUniqueWithoutSessionInput = {
    where: RollingMemoryWhereUniqueInput
    update: XOR<RollingMemoryUpdateWithoutSessionInput, RollingMemoryUncheckedUpdateWithoutSessionInput>
    create: XOR<RollingMemoryCreateWithoutSessionInput, RollingMemoryUncheckedCreateWithoutSessionInput>
  }

  export type RollingMemoryUpdateWithWhereUniqueWithoutSessionInput = {
    where: RollingMemoryWhereUniqueInput
    data: XOR<RollingMemoryUpdateWithoutSessionInput, RollingMemoryUncheckedUpdateWithoutSessionInput>
  }

  export type RollingMemoryUpdateManyWithWhereWithoutSessionInput = {
    where: RollingMemoryScalarWhereInput
    data: XOR<RollingMemoryUpdateManyMutationInput, RollingMemoryUncheckedUpdateManyWithoutSessionInput>
  }

  export type LookupMemoryUpsertWithWhereUniqueWithoutSessionInput = {
    where: LookupMemoryWhereUniqueInput
    update: XOR<LookupMemoryUpdateWithoutSessionInput, LookupMemoryUncheckedUpdateWithoutSessionInput>
    create: XOR<LookupMemoryCreateWithoutSessionInput, LookupMemoryUncheckedCreateWithoutSessionInput>
  }

  export type LookupMemoryUpdateWithWhereUniqueWithoutSessionInput = {
    where: LookupMemoryWhereUniqueInput
    data: XOR<LookupMemoryUpdateWithoutSessionInput, LookupMemoryUncheckedUpdateWithoutSessionInput>
  }

  export type LookupMemoryUpdateManyWithWhereWithoutSessionInput = {
    where: LookupMemoryScalarWhereInput
    data: XOR<LookupMemoryUpdateManyMutationInput, LookupMemoryUncheckedUpdateManyWithoutSessionInput>
  }

  export type UserCreateWithoutRollingMemoriesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    chatSessions?: ChatSessionCreateNestedManyWithoutUserInput
    lookupMemories?: LookupMemoryCreateNestedManyWithoutUserInput
    ledger?: LedgerMemoryCreateNestedOneWithoutUserInput
  }

  export type UserUncheckedCreateWithoutRollingMemoriesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    chatSessions?: ChatSessionUncheckedCreateNestedManyWithoutUserInput
    lookupMemories?: LookupMemoryUncheckedCreateNestedManyWithoutUserInput
    ledger?: LedgerMemoryUncheckedCreateNestedOneWithoutUserInput
  }

  export type UserCreateOrConnectWithoutRollingMemoriesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRollingMemoriesInput, UserUncheckedCreateWithoutRollingMemoriesInput>
  }

  export type ChatSessionCreateWithoutRollingMemoriesInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutChatSessionsInput
    lookupMemories?: LookupMemoryCreateNestedManyWithoutSessionInput
  }

  export type ChatSessionUncheckedCreateWithoutRollingMemoriesInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    lookupMemories?: LookupMemoryUncheckedCreateNestedManyWithoutSessionInput
  }

  export type ChatSessionCreateOrConnectWithoutRollingMemoriesInput = {
    where: ChatSessionWhereUniqueInput
    create: XOR<ChatSessionCreateWithoutRollingMemoriesInput, ChatSessionUncheckedCreateWithoutRollingMemoriesInput>
  }

  export type UserUpsertWithoutRollingMemoriesInput = {
    update: XOR<UserUpdateWithoutRollingMemoriesInput, UserUncheckedUpdateWithoutRollingMemoriesInput>
    create: XOR<UserCreateWithoutRollingMemoriesInput, UserUncheckedCreateWithoutRollingMemoriesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRollingMemoriesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRollingMemoriesInput, UserUncheckedUpdateWithoutRollingMemoriesInput>
  }

  export type UserUpdateWithoutRollingMemoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatSessions?: ChatSessionUpdateManyWithoutUserNestedInput
    lookupMemories?: LookupMemoryUpdateManyWithoutUserNestedInput
    ledger?: LedgerMemoryUpdateOneWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutRollingMemoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatSessions?: ChatSessionUncheckedUpdateManyWithoutUserNestedInput
    lookupMemories?: LookupMemoryUncheckedUpdateManyWithoutUserNestedInput
    ledger?: LedgerMemoryUncheckedUpdateOneWithoutUserNestedInput
  }

  export type ChatSessionUpsertWithoutRollingMemoriesInput = {
    update: XOR<ChatSessionUpdateWithoutRollingMemoriesInput, ChatSessionUncheckedUpdateWithoutRollingMemoriesInput>
    create: XOR<ChatSessionCreateWithoutRollingMemoriesInput, ChatSessionUncheckedCreateWithoutRollingMemoriesInput>
    where?: ChatSessionWhereInput
  }

  export type ChatSessionUpdateToOneWithWhereWithoutRollingMemoriesInput = {
    where?: ChatSessionWhereInput
    data: XOR<ChatSessionUpdateWithoutRollingMemoriesInput, ChatSessionUncheckedUpdateWithoutRollingMemoriesInput>
  }

  export type ChatSessionUpdateWithoutRollingMemoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutChatSessionsNestedInput
    lookupMemories?: LookupMemoryUpdateManyWithoutSessionNestedInput
  }

  export type ChatSessionUncheckedUpdateWithoutRollingMemoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    lookupMemories?: LookupMemoryUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type UserCreateWithoutLookupMemoriesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    chatSessions?: ChatSessionCreateNestedManyWithoutUserInput
    rollingMemories?: RollingMemoryCreateNestedManyWithoutUserInput
    ledger?: LedgerMemoryCreateNestedOneWithoutUserInput
  }

  export type UserUncheckedCreateWithoutLookupMemoriesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    chatSessions?: ChatSessionUncheckedCreateNestedManyWithoutUserInput
    rollingMemories?: RollingMemoryUncheckedCreateNestedManyWithoutUserInput
    ledger?: LedgerMemoryUncheckedCreateNestedOneWithoutUserInput
  }

  export type UserCreateOrConnectWithoutLookupMemoriesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutLookupMemoriesInput, UserUncheckedCreateWithoutLookupMemoriesInput>
  }

  export type ChatSessionCreateWithoutLookupMemoriesInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutChatSessionsInput
    rollingMemories?: RollingMemoryCreateNestedManyWithoutSessionInput
  }

  export type ChatSessionUncheckedCreateWithoutLookupMemoriesInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    rollingMemories?: RollingMemoryUncheckedCreateNestedManyWithoutSessionInput
  }

  export type ChatSessionCreateOrConnectWithoutLookupMemoriesInput = {
    where: ChatSessionWhereUniqueInput
    create: XOR<ChatSessionCreateWithoutLookupMemoriesInput, ChatSessionUncheckedCreateWithoutLookupMemoriesInput>
  }

  export type UserUpsertWithoutLookupMemoriesInput = {
    update: XOR<UserUpdateWithoutLookupMemoriesInput, UserUncheckedUpdateWithoutLookupMemoriesInput>
    create: XOR<UserCreateWithoutLookupMemoriesInput, UserUncheckedCreateWithoutLookupMemoriesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutLookupMemoriesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutLookupMemoriesInput, UserUncheckedUpdateWithoutLookupMemoriesInput>
  }

  export type UserUpdateWithoutLookupMemoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatSessions?: ChatSessionUpdateManyWithoutUserNestedInput
    rollingMemories?: RollingMemoryUpdateManyWithoutUserNestedInput
    ledger?: LedgerMemoryUpdateOneWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutLookupMemoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatSessions?: ChatSessionUncheckedUpdateManyWithoutUserNestedInput
    rollingMemories?: RollingMemoryUncheckedUpdateManyWithoutUserNestedInput
    ledger?: LedgerMemoryUncheckedUpdateOneWithoutUserNestedInput
  }

  export type ChatSessionUpsertWithoutLookupMemoriesInput = {
    update: XOR<ChatSessionUpdateWithoutLookupMemoriesInput, ChatSessionUncheckedUpdateWithoutLookupMemoriesInput>
    create: XOR<ChatSessionCreateWithoutLookupMemoriesInput, ChatSessionUncheckedCreateWithoutLookupMemoriesInput>
    where?: ChatSessionWhereInput
  }

  export type ChatSessionUpdateToOneWithWhereWithoutLookupMemoriesInput = {
    where?: ChatSessionWhereInput
    data: XOR<ChatSessionUpdateWithoutLookupMemoriesInput, ChatSessionUncheckedUpdateWithoutLookupMemoriesInput>
  }

  export type ChatSessionUpdateWithoutLookupMemoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutChatSessionsNestedInput
    rollingMemories?: RollingMemoryUpdateManyWithoutSessionNestedInput
  }

  export type ChatSessionUncheckedUpdateWithoutLookupMemoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    rollingMemories?: RollingMemoryUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type UserCreateWithoutLedgerInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    chatSessions?: ChatSessionCreateNestedManyWithoutUserInput
    rollingMemories?: RollingMemoryCreateNestedManyWithoutUserInput
    lookupMemories?: LookupMemoryCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutLedgerInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    createdAt?: Date | string
    chatSessions?: ChatSessionUncheckedCreateNestedManyWithoutUserInput
    rollingMemories?: RollingMemoryUncheckedCreateNestedManyWithoutUserInput
    lookupMemories?: LookupMemoryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutLedgerInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutLedgerInput, UserUncheckedCreateWithoutLedgerInput>
  }

  export type UserUpsertWithoutLedgerInput = {
    update: XOR<UserUpdateWithoutLedgerInput, UserUncheckedUpdateWithoutLedgerInput>
    create: XOR<UserCreateWithoutLedgerInput, UserUncheckedCreateWithoutLedgerInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutLedgerInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutLedgerInput, UserUncheckedUpdateWithoutLedgerInput>
  }

  export type UserUpdateWithoutLedgerInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatSessions?: ChatSessionUpdateManyWithoutUserNestedInput
    rollingMemories?: RollingMemoryUpdateManyWithoutUserNestedInput
    lookupMemories?: LookupMemoryUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutLedgerInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatSessions?: ChatSessionUncheckedUpdateManyWithoutUserNestedInput
    rollingMemories?: RollingMemoryUncheckedUpdateManyWithoutUserNestedInput
    lookupMemories?: LookupMemoryUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ChatSessionCreateManyUserInput = {
    id?: string
    title?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RollingMemoryCreateManyUserInput = {
    id?: string
    timestamp?: Date | string
    message: string
    assistantReply?: string | null
    emotion: string
    intensity: number
    sessionId: string
  }

  export type LookupMemoryCreateManyUserInput = {
    id?: string
    sessionId: string
    startTime: Date | string
    endTime: Date | string
    summary: string
    emotion: string
    intensity: number
  }

  export type ChatSessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rollingMemories?: RollingMemoryUpdateManyWithoutSessionNestedInput
    lookupMemories?: LookupMemoryUpdateManyWithoutSessionNestedInput
  }

  export type ChatSessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rollingMemories?: RollingMemoryUncheckedUpdateManyWithoutSessionNestedInput
    lookupMemories?: LookupMemoryUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type ChatSessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RollingMemoryUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    session?: ChatSessionUpdateOneRequiredWithoutRollingMemoriesNestedInput
  }

  export type RollingMemoryUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    sessionId?: StringFieldUpdateOperationsInput | string
  }

  export type RollingMemoryUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    sessionId?: StringFieldUpdateOperationsInput | string
  }

  export type LookupMemoryUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    session?: ChatSessionUpdateOneRequiredWithoutLookupMemoriesNestedInput
  }

  export type LookupMemoryUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
  }

  export type LookupMemoryUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
  }

  export type RollingMemoryCreateManySessionInput = {
    id?: string
    timestamp?: Date | string
    message: string
    assistantReply?: string | null
    emotion: string
    intensity: number
    userId: string
  }

  export type LookupMemoryCreateManySessionInput = {
    id?: string
    userId: string
    startTime: Date | string
    endTime: Date | string
    summary: string
    emotion: string
    intensity: number
  }

  export type RollingMemoryUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    user?: UserUpdateOneRequiredWithoutRollingMemoriesNestedInput
  }

  export type RollingMemoryUncheckedUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    userId?: StringFieldUpdateOperationsInput | string
  }

  export type RollingMemoryUncheckedUpdateManyWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: StringFieldUpdateOperationsInput | string
    assistantReply?: NullableStringFieldUpdateOperationsInput | string | null
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    userId?: StringFieldUpdateOperationsInput | string
  }

  export type LookupMemoryUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
    user?: UserUpdateOneRequiredWithoutLookupMemoriesNestedInput
  }

  export type LookupMemoryUncheckedUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
  }

  export type LookupMemoryUncheckedUpdateManyWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    startTime?: DateTimeFieldUpdateOperationsInput | Date | string
    endTime?: DateTimeFieldUpdateOperationsInput | Date | string
    summary?: StringFieldUpdateOperationsInput | string
    emotion?: StringFieldUpdateOperationsInput | string
    intensity?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}