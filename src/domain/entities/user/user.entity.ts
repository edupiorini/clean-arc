import { IdModule, type Id } from "../../value-objects/id/id.vo";

export type User = Readonly<{
  id: Id;
  firstName: string;
  lastName: string;
  email: string; //?
  createdAt: Date;
}>;

type NewUserParams = {
  id: Id;
  firstName: string;
  lastName: string;
  email: string; //?
  createdAt?: Date;
};
function newUser({
  id,
  email,
  firstName,
  lastName,
  createdAt,
}: NewUserParams): User {
  return {
    createdAt: createdAt || new Date(),
    email,
    firstName,
    id,
    lastName,
  };
}

type CreateUserParams = {
  id?: Id;
  firstName: string;
  lastName: string;
  email: string;
};

function create({ email, firstName, lastName, id }: CreateUserParams) {
  const userId = id ? id : IdModule.create();

  const userCreated = newUser({
    email,
    firstName,
    id: userId,
    lastName,
  });

  //manca la validation

  return userCreated;
}

export const UserModule = {
  create,
};
