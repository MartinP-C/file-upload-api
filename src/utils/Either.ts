type Success<T> = {
  result: "Success";
  value: T;
};

type Failure = {
  result: "Failure";
  reason: string;
};

export type Either<T> = Success<T> | Failure;
