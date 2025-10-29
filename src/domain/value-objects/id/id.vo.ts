export type Id = Readonly<{
  value: string;
}>;

// Funzione per creare un nuovo Id
// riceve gli stessi parametri di costruzione di un Id presenti nella entity/VO
// non fa validation
function newId(value: string): Id {
  return { value };
}

function validate(id: Id): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id.value);
}

function create(value?: string): Id {
  const id = value ? value : crypto.randomUUID();

  const createdID: Id = newId(id);

  if (!validate(createdID)) {
    throw new Error("Invalid ID format");
  }

  return createdID;
}

function toString(entity: Id): string {
  return entity.value.toString();
}
export const IdModule = {
  create,
  toString,
};
