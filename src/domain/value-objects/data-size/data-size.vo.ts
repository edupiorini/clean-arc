type SizeType = "Mb" | "Gb" | "Tb";

export type DataSize = Readonly<{
  size: number;
  type: SizeType;
}>;

function newDataSize(size: number, sizeType: SizeType): DataSize {
  return {
    size,
    type: sizeType,
  };
}

function validate(entity: DataSize): boolean {
  const { size, type } = entity;

  if (size < 0 || size === 0) {
    return false;
  }
  switch (type) {
    case "Gb":
      return true;
    case "Mb":
      return true;
    case "Tb":
      return true;
    default:
      return false;
  }
}

function create(size: number, sizeType: string): DataSize {
  const newSizeType = sizeType.toLowerCase();
  let parsedSizeType = "" as SizeType;

  if (newSizeType === "gb") {
    parsedSizeType = "Gb";
  } else if (newSizeType === "mb") {
    parsedSizeType = "Mb";
  } else if (newSizeType === "tb") {
    parsedSizeType = "Tb";
  }

  const datasize = newDataSize(size, parsedSizeType);

  if (!validate(datasize)) {
    throw new Error("DataSize is invalid!");
  }

  return datasize;
}
// function createFromString(sizeString: string): DataSize{

// }
export const DataSizeModule = {
  create,
};
