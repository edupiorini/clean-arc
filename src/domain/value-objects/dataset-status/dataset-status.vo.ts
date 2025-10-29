export enum DatasetStatusEnum {
  FINALIZED = "finalized",
  PUBLISHED = "published",
  DRAFT = "draft",
  DERIVED = "derived",
  DELETED = "deleted",
}

export type DatasetStatus = Readonly<{
  value: DatasetStatusEnum;
}>;

function newDatasetStatus(value: DatasetStatusEnum): DatasetStatus {
  return { value };
}

function create(value: string): DatasetStatus {
  const newValue = value.toLowerCase();
  switch (newValue) {
    case DatasetStatusEnum.FINALIZED:
      return newDatasetStatus(DatasetStatusEnum.FINALIZED);
    case DatasetStatusEnum.PUBLISHED:
      return newDatasetStatus(DatasetStatusEnum.PUBLISHED);
    case DatasetStatusEnum.DRAFT:
      return newDatasetStatus(DatasetStatusEnum.DRAFT);
    case DatasetStatusEnum.DERIVED:
      return newDatasetStatus(DatasetStatusEnum.DERIVED);
    case DatasetStatusEnum.DELETED:
      return newDatasetStatus(DatasetStatusEnum.DELETED);
    default:
      throw new Error(`Invalid DatasetStatus value: ${value}`);
  }
}

function toString(entity: DatasetStatus): string {
  const entityString = entity.value.toString();

  return entityString;
}

export const DatasetStatusModule = {
  create,
  toString,
};
